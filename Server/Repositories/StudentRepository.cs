using Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Repositories
{
    public class StudentRepository : IStudentRepository
    {
        private readonly ChugimDbContext _context;

        public StudentRepository(ChugimDbContext context)
        {
            _context = context;
        }

        public async Task AddStudentsAsync(IEnumerable<Student> students)
        {
            await _context.Students.AddRangeAsync(students);
            await _context.SaveChangesAsync();
        }

        public async Task<List<Student>> GetStudentsByFamilyIdAsync(int familyId)
        {
            return await _context.Students
             .Where(s => s.FamilyId == familyId)
             .ToListAsync();
        }
    }
}