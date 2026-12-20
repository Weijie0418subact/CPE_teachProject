import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { PROBLEMS } from "./problems_data.mjs";
import { UNITS } from "./curriculum_data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");

function findGpp() {
  const candidates = [
    "g++",
    "C:\\msys64\\ucrt64\\bin\\g++.exe",
    "C:\\msys64\\mingw64\\bin\\g++.exe",
    "C:\\MinGW\\bin\\g++.exe"
  ];
  for (const c of candidates) {
    const res = spawnSync(c, ["--version"], { encoding: "utf8" });
    if (res.status === 0) return c;
  }
  throw new Error("g++ compiler not found!");
}

const GPP = findGpp();
const GPP_DIR = path.isAbsolute(GPP) ? path.dirname(GPP) : null;

function buildEnv() {
  const env = { ...process.env };
  if (GPP_DIR) {
    env.PATH = `${GPP_DIR};${env.PATH || ""}`;
  }
  return env;
}

const ENV = buildEnv();

function normalizeLF(str) {
  return (str || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}

function compileAndRun(label, code, testcases, tmpDir) {
  const srcPath = path.join(tmpDir, `${label}.cpp`);
  const exePath = path.join(tmpDir, process.platform === "win32" ? `${label}.exe` : label);
  fs.writeFileSync(srcPath, code, "utf8");

  const comp = spawnSync(
    GPP,
    ["-std=c++17", "-O2", "-Wall", "-Wextra", "-finput-charset=UTF-8", "-fexec-charset=UTF-8", srcPath, "-o", exePath],
    { encoding: "utf8", env: ENV, cwd: tmpDir }
  );

  if (comp.status !== 0) {
    throw new Error(`[COMPILE ERROR] ${label}:\n${comp.stderr || comp.stdout}`);
  }
  if (comp.stderr && comp.stderr.trim().length > 0) {
    throw new Error(`[COMPILER WARNING] ${label}:\n${comp.stderr}`);
  }

  const outCases = [];
  for (let i = 0; i < testcases.length; i++) {
    const tc = testcases[i];
    const run = spawnSync(exePath, [], {
      input: tc.input,
      encoding: "utf8",
      env: ENV,
      cwd: tmpDir,
      timeout: 5000
    });
    if (run.error) throw new Error(`[RUN ERROR] ${label} #${i + 1}: ${run.error.message}`);
    if (run.status !== 0) throw new Error(`[RE] ${label} #${i + 1}: exit ${run.status}\n${run.stderr}`);

    const actual = normalizeLF(run.stdout);
    if (tc.expected !== undefined && tc.expected !== null) {
      const expected = normalizeLF(tc.expected);
      if (actual !== expected) {
        throw new Error(
          `[OUTPUT MISMATCH] ${label} #${i + 1}\n--- EXPECTED ---\n${JSON.stringify(expected)}\n--- ACTUAL ---\n${JSON.stringify(actual)}`
        );
      }
    }
    outCases.push({
      input: tc.input,
      output: actual,
      is_sample: Boolean(tc.is_sample)
    });
  }
  return outCases;
}

function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "cpe_build_"));
  try {
    console.log(`Using g++: ${GPP}`);
    const builtProblems = [];
    let totalCases = 0;

    for (const p of PROBLEMS) {
      const rawCases = [
        ...p.samples.map((s) => ({ input: s.input, expected: s.expected, is_sample: true })),
        ...p.hidden_inputs.map((inp) => ({ input: inp, expected: null, is_sample: false }))
      ];
      const verifiedCases = compileAndRun(p.id, p.reference_code, rawCases, tmpDir);
      totalCases += verifiedCases.length;

      builtProblems.push({
        id: p.id,
        uva: p.uva,
        series: p.series,
        title: p.title,
        difficulty: p.difficulty,
        stars: p.stars,
        stage: p.stage,
        unit_id: p.unit_id,
        tags: p.tags,
        time_complexity: p.time_complexity,
        space_complexity: p.space_complexity,
        time_limit_sec: p.time_limit_sec,
        visualizer: p.visualizer,
        statement: p.statement,
        input_spec: p.input_spec,
        output_spec: p.output_spec,
        syntax_tools: p.syntax_tools,
        algorithm_guide: p.algorithm_guide,
        traps: p.traps,
        one_liner: p.one_liner,
        hints: p.hints,
        starter_code: p.starter_code,
        reference_code: p.reference_code,
        samples: p.samples.map((s) => ({ input: normalizeLF(s.input), output: normalizeLF(s.expected) })),
        testcases: verifiedCases
      });
      console.log(`  [PASS] ${p.id} (${p.uva}) - 0 warnings, ${verifiedCases.length} testcases verified`);
    }

    // Verify every mini_code lab in curriculum
    let miniCount = 0;
    let nodeCount = 0;
    let lessonCount = 0;
    let bossCount = 0;
    const problemIds = new Set(builtProblems.map((p) => p.id));

    for (const unit of UNITS) {
      for (const node of unit.nodes) {
        nodeCount++;
        if (node.type === "boss") {
          bossCount++;
          if (!problemIds.has(node.problem_id)) {
            throw new Error(`Boss node ${node.id} references unknown problem ${node.problem_id}`);
          }
        } else {
          lessonCount++;
          for (let sIdx = 0; sIdx < node.steps.length; sIdx++) {
            const step = node.steps[sIdx];
            if (step.type === "mini_code") {
              miniCount++;
              const label = `${node.id}_s${sIdx}`;
              const rawMiniCases = step.testcases.map((tc) => ({
                input: tc.input,
                expected: tc.output,
                is_sample: true
              }));
              const verified = compileAndRun(label, step.reference_code, rawMiniCases, tmpDir);
              step.testcases = verified.map((v) => ({ input: v.input, output: v.output }));
              console.log(`  [PASS] mini_code ${label} (${step.title}) - 0 warnings, ${verified.length} cases`);
            }
          }
        }
      }
    }

    const curriculum = {
      title: "Amber CPE Academy — 琥珀書房演算法互動學院",
      version: "1.0.0",
      total_units: UNITS.length,
      total_nodes: nodeCount,
      total_lessons: lessonCount,
      total_bosses: bossCount,
      total_mini_labs: miniCount,
      units: UNITS
    };

    fs.writeFileSync(path.join(DATA_DIR, "problems.json"), JSON.stringify(builtProblems, null, 2) + "\n", "utf8");
    fs.writeFileSync(path.join(DATA_DIR, "curriculum.json"), JSON.stringify(curriculum, null, 2) + "\n", "utf8");

    console.log(`\nDONE! Generated ${builtProblems.length} problems (${totalCases} testcases) and ${UNITS.length} units (${nodeCount} nodes: ${lessonCount} lessons, ${bossCount} bosses, ${miniCount} mini-labs).`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
