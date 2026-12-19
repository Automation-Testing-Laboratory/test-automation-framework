import { Status } from "@cucumber/cucumber";
import { loadConfiguration, runCucumber } from "@cucumber/cucumber/api";

type Envelope = Parameters<NonNullable<Parameters<typeof runCucumber>[2]>>[0];
type Pickle = NonNullable<Envelope["pickle"]>;
type StepResult = NonNullable<Envelope["testStepFinished"]>;

const suiteTags = new Set(["@smoke", "@negative", "@regression"]);
const featureTags = new Set(["@auth", "@inventory", "@cart", "@checkout"]);
const idTag = /^@id:[A-Z]+-\d{3}$/u;

const problems = new Set<string>();
const pickles = new Map<string, Pickle>();
const pickleIdByTestCase = new Map<string, string>();
const testCaseByAttempt = new Map<string, string>();

const label = ({ name, uri }: Pickle) => `${uri}: "${name}"`;

const checkStep = ({ testCaseStartedId, testStepResult }: StepResult) => {
  const { status } = testStepResult;
  if (status !== Status.UNDEFINED && status !== Status.AMBIGUOUS) {
    return;
  }
  const testCaseId = testCaseByAttempt.get(testCaseStartedId) ?? "";
  const pickle = pickles.get(pickleIdByTestCase.get(testCaseId) ?? "");
  const scenario = pickle ? label(pickle) : "Unknown scenario";
  problems.add(`${scenario} has an ${status.toLowerCase()} step`);
};

const collect = (envelope: Envelope) => {
  const { parseError, pickle, testCase, testCaseStarted, testStepFinished } =
    envelope;
  if (parseError) {
    problems.add(`${parseError.source.uri}: ${parseError.message}`);
  }
  if (pickle) {
    pickles.set(pickle.id, pickle);
  }
  if (testCase) {
    pickleIdByTestCase.set(testCase.id, testCase.pickleId);
  }
  if (testCaseStarted) {
    testCaseByAttempt.set(testCaseStarted.id, testCaseStarted.testCaseId);
  }
  if (testStepFinished) {
    checkStep(testStepFinished);
  }
};

const checkTags = () => {
  const scenarioById = new Map<string, string>();
  for (const pickle of pickles.values()) {
    const tags = pickle.tags.map(({ name }) => name);
    const ids = tags.filter((tag) => tag.startsWith("@id:"));
    const counts = {
      ID: ids.length,
      feature: tags.filter((tag) => featureTags.has(tag)).length,
      suite: tags.filter((tag) => suiteTags.has(tag)).length,
    };
    for (const [kind, count] of Object.entries(counts)) {
      if (count !== 1) {
        problems.add(
          `${label(pickle)} needs exactly one ${kind} tag, found ${count}`
        );
      }
    }
    // All rows of a Scenario Outline share the first AST node.
    const scenario = `${pickle.uri}#${pickle.astNodeIds[0]}`;
    for (const id of ids) {
      if (!idTag.test(id)) {
        problems.add(`${label(pickle)} has a malformed ID tag: ${id}`);
      }
      if ((scenarioById.get(id) ?? scenario) !== scenario) {
        problems.add(`${label(pickle)} reuses ${id}`);
      }
      scenarioById.set(id, scenario);
    }
  }
};

const { runConfiguration } = await loadConfiguration({
  provided: { dryRun: true },
});
// The Allure reporter would write dry-run results into the real report.
runConfiguration.formats = {
  files: {},
  options: {},
  publish: false,
  stdout: "summary",
};
await runCucumber(runConfiguration, {}, collect);
checkTags();

if (pickles.size === 0) {
  problems.add("No scenarios found");
}
if (problems.size > 0) {
  console.error(`\ncheck:features failed:\n- ${[...problems].join("\n- ")}`);
  process.exitCode = 1;
}
