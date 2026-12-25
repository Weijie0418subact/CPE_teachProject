using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Windows.Forms;

namespace CPEAcademy;

internal static class Program
{
    [STAThread]
    private static int Main(string[] args)
    {
        string baseDir = ResolveProjectRoot();

        if (args.Length > 0 && args[0] == "--self-test")
        {
            string? logPath = args.Length > 1 ? args[1] : null;
            return RunSelfTest(baseDir, logPath);
        }

        ApplicationConfiguration.Initialize();
        Application.Run(new MainForm(baseDir));
        return 0;
    }

    private static string ResolveProjectRoot()
    {
        string? dir = AppContext.BaseDirectory;
        for (int i = 0; i < 6 && !string.IsNullOrEmpty(dir); i++)
        {
            if (File.Exists(Path.Combine(dir, "data", "problems.json")) &&
                File.Exists(Path.Combine(dir, "data", "curriculum.json")) &&
                Directory.Exists(Path.Combine(dir, "static")))
            {
                return dir;
            }
            dir = Directory.GetParent(dir)?.FullName;
        }
        return AppContext.BaseDirectory;
    }

    private static int RunSelfTest(string baseDir, string? logPath)
    {
        var sb = new System.Text.StringBuilder();
        void Log(string msg) { sb.AppendLine(msg); try { Console.WriteLine(msg); } catch { } }
        void Err(string msg) { sb.AppendLine("ERROR: " + msg); try { Console.Error.WriteLine(msg); } catch { } }
        void Flush() { if (!string.IsNullOrEmpty(logPath)) { try { File.WriteAllText(logPath, sb.ToString(), System.Text.Encoding.UTF8); } catch { } } }

        try
        {
            Log($"BaseDir: {baseDir}");
            var engine = new JudgeEngine(baseDir);
            var health = engine.GetHealth();
            Log($"Health: g++={health.GppAvailable} ({health.GppVersion}), MSVC={health.MsvcAvailable}");

            using (var doc = JsonDocument.Parse(engine.GetCurriculumJson()))
            {
                int units = doc.RootElement.GetProperty("units").GetArrayLength();
                Log($"Curriculum loaded: {units} units");
                if (units != 11)
                {
                    Err($"Expected 11 units, got {units}");
                    Flush();
                    return 1;
                }
            }

            var problems = engine.GetProblems();
            Log($"Problems loaded: {problems.Count}");
            if (problems.Count != 21)
            {
                Err($"Expected 21 problems, got {problems.Count}");
                Flush();
                return 2;
            }

            var (peStatus, peMsg) = JudgeEngine.CompareOutputs("Discarded cards: \nRemaining card: 1\n", "Discarded cards:\nRemaining card: 1\n");
            if (peStatus != "PE") { Err($"PE detection failed: got {peStatus}"); Flush(); return 3; }
            Log($"PE detection test: PASS ({peMsg})");

            var (blStatus, _) = JudgeEngine.CompareOutputs("\na\n", "\na\n");
            if (blStatus != "AC") { Err($"Blank line AC failed: got {blStatus}"); Flush(); return 4; }
            var (blPeStatus, _) = JudgeEngine.CompareOutputs("a\n", "\na\n");
            if (blPeStatus == "AC") { Err("Blank line sensitivity failed: should not be AC"); Flush(); return 5; }
            Log("Blank line preservation test: PASS");

            if (!health.GppAvailable && !health.MsvcAvailable) { Err("No C++ compiler available."); Flush(); return 6; }

            string lang = health.GppAvailable ? "cpp_gpp" : "cpp_msvc";
            foreach (var p in problems)
            {
                var detail = engine.GetProblemDetail(p.Id)!;
                var res = engine.Submit(p.Id, lang, detail.ReferenceCode);
                Log($"  {p.Id} ({lang}) -> {res.Verdict} [{res.Passed}/{res.Total}] {res.TotalTimeMs}ms");
                if (res.Verdict != "AC" || res.Passed != res.Total)
                {
                    Err($"FAILED {p.Id}: {res.CompileError}");
                    Flush();
                    return 10;
                }
            }

            var miniRes = engine.JudgeMini(
                lang,
                "#include <iostream>\nint main(){int a,b;std::cin>>a>>b;std::cout<<a+b<<'\\n';}",
                new List<MiniCaseInput>
                {
                    new() { Input = "3 4\n", Output = "7\n" },
                    new() { Input = "-5 10\n", Output = "5\n" }
                });
            Log($"JudgeMini test: {miniRes.Verdict} [{miniRes.Passed}/{miniRes.Total}]");
            if (miniRes.Verdict != "AC") { Flush(); return 11; }

            Log("\nSELF-TEST PASSED: 21/21 AC, PE detection PASS, JudgeMini PASS!");
            Flush();
            return 0;
        }
        catch (Exception ex) { Err(ex.ToString()); Flush(); return 99; }
    }
}
