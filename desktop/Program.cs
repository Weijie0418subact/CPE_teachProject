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
            return RunSelfTest(baseDir);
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

    private static int RunSelfTest(string baseDir)
    {
        try
        {
            Console.WriteLine($"BaseDir: {baseDir}");
            var engine = new JudgeEngine(baseDir);
            var health = engine.GetHealth();
            Console.WriteLine($"Health: g++={health.GppAvailable} ({health.GppVersion}), MSVC={health.MsvcAvailable}");

            using (var doc = JsonDocument.Parse(engine.GetCurriculumJson()))
            {
                int units = doc.RootElement.GetProperty("units").GetArrayLength();
                Console.WriteLine($"Curriculum loaded: {units} units");
                if (units != 9)
                {
                    Console.Error.WriteLine($"Expected 9 units, got {units}");
                    return 1;
                }
            }

            var problems = engine.GetProblems();
            Console.WriteLine($"Problems loaded: {problems.Count}");
            if (problems.Count != 14)
            {
                Console.Error.WriteLine($"Expected 14 problems, got {problems.Count}");
                return 2;
            }

            // Test PE detection logic
            var (peStatus, peMsg) = JudgeEngine.CompareOutputs("Discarded cards: \nRemaining card: 1\n", "Discarded cards:\nRemaining card: 1\n");
            if (peStatus != "PE")
            {
                Console.Error.WriteLine($"PE detection failed: got {peStatus}");
                return 3;
            }
            Console.WriteLine($"PE detection test: PASS ({peMsg})");

            // Test blank-line preservation (CPE26F2 case)
            var (blStatus, _) = JudgeEngine.CompareOutputs("\na\n", "\na\n");
            if (blStatus != "AC")
            {
                Console.Error.WriteLine($"Blank line AC failed: got {blStatus}");
                return 4;
            }
            var (blPeStatus, _) = JudgeEngine.CompareOutputs("a\n", "\na\n");
            if (blPeStatus == "AC")
            {
                Console.Error.WriteLine("Blank line sensitivity failed: should not be AC");
                return 5;
            }
            Console.WriteLine("Blank line preservation test: PASS");

            if (!health.GppAvailable && !health.MsvcAvailable)
            {
                Console.Error.WriteLine("No C++ compiler available for judging test.");
                return 6;
            }

            string lang = health.GppAvailable ? "cpp_gpp" : "cpp_msvc";
            foreach (var p in problems)
            {
                var detail = engine.GetProblemDetail(p.Id)!;
                var res = engine.Submit(p.Id, lang, detail.ReferenceCode);
                Console.WriteLine($"  {p.Id} ({lang}) -> {res.Verdict} [{res.Passed}/{res.Total}] {res.TotalTimeMs}ms");
                if (res.Verdict != "AC" || res.Passed != res.Total)
                {
                    Console.Error.WriteLine($"FAILED {p.Id}: {res.CompileError}");
                    return 10;
                }
            }

            // Test JudgeMini
            var miniRes = engine.JudgeMini(
                lang,
                "#include <iostream>\nint main(){int a,b;std::cin>>a>>b;std::cout<<a+b<<'\\n';}",
                new List<MiniCaseInput>
                {
                    new() { Input = "3 4\n", Output = "7\n" },
                    new() { Input = "-5 10\n", Output = "5\n" }
                });
            Console.WriteLine($"JudgeMini test: {miniRes.Verdict} [{miniRes.Passed}/{miniRes.Total}]");
            if (miniRes.Verdict != "AC") return 11;

            Console.WriteLine("\nSELF-TEST PASSED: 14/14 AC, PE detection PASS, JudgeMini PASS!");
            return 0;
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine(ex);
            return 99;
        }
    }
}
