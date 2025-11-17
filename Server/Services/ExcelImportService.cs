using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ClosedXML.Excel;
using Entities;
using Repositories;
using Microsoft.EntityFrameworkCore;

namespace Services
{
    public class ExcelImportService : IExcelImportService
    {
        private readonly ChugimDbContext _context;
        private readonly IFamilyRepository _familyRepo;
        private readonly IStudentRepository _studentRepo;

        public ExcelImportService(
            ChugimDbContext context,
            IFamilyRepository familyRepo,
            IStudentRepository studentRepo)
        {
            _context = context;
            _familyRepo = familyRepo;
            _studentRepo = studentRepo;
        }

        public async Task ImportExcelAsync(Stream excelStream)
        {
            using var workbook = new XLWorkbook(excelStream);
            var ws = workbook.Worksheet(1);
            var rows = ws.RangeUsed().RowsUsed().Skip(1); // לדלג על כותרות

            var familiesDict = new Dictionary<string, Family>(); // למניעת כפילויות באותו ייבוא
            var studentsToAdd = new List<Student>();

            // טען מראש משפחות קיימות מה-DB למניעת כפילויות
            var existingFamilies = await _context.Families
                .AsNoTracking()
                .ToDictionaryAsync(f => (f.LastName + "|" + f.Street + "|" + f.Number).Trim(), f => f);

            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                foreach (var row in rows)
                {
                    string lastName = row.Cell(2).GetValue<string>()?.Trim() ?? "Unknown";
                    string street = row.Cell(5).GetValue<string>()?.Trim();
                    string number = row.Cell(4).GetValue<string>()?.Trim();
                    string familyKey = (lastName + "|" + street + "|" + number).Trim();

                    Family family;

                    if (familiesDict.ContainsKey(familyKey))
                    {
                        family = familiesDict[familyKey];
                    }
                    else if (existingFamilies.ContainsKey(familyKey))
                    {
                        family = existingFamilies[familyKey];
                        familiesDict[familyKey] = family;
                    }
                    else
                    {
                        family = new Family
                        {
                            LastName = lastName,
                            Street = street,
                            Number = number,
                            HomePhone = row.Cell(6).GetValue<string>()?.Trim(),
                            MobileFather = row.Cell(14).GetValue<string>()?.Trim(),
                            MobileMother = row.Cell(15).GetValue<string>()?.Trim()
                        };

                        await _familyRepo.AddFamilyAsync(family);
                        familiesDict[familyKey] = family;
                    }

                    var student = new Student
                    {
                        FirstName = row.Cell(3).GetValue<string>()?.Trim() ?? "Unknown",
                        Idnumber = row.Cell(8).GetValue<string>()?.Trim(),
                        Class = row.Cell(9).GetValue<string>()?.Trim(),
                        ClassNumber = int.TryParse(row.Cell(12).GetValue<string>(), out var cn) ? cn : null,
                        BirthDate = DateTime.TryParse(row.Cell(10).GetValue<string>(), out var dt) ? DateOnly.FromDateTime(dt) : null,
                        FamilyId = family.FamilyId
                    };

                    studentsToAdd.Add(student);
                }

                // שמירת תלמידים
                await _studentRepo.AddStudentsAsync(studentsToAdd);

                await transaction.CommitAsync();
            }
            catch (Exception ex)
            {
                await transaction.RollbackAsync();
                throw new Exception("Excel import failed: " + ex.Message);
            }
        }
    }
}
