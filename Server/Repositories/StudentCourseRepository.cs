using Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Repositories
{
    public class StudentCourseRepository : IStudentCourseRepository
    {
        private readonly ChugimDbContext _context;

        public StudentCourseRepository(ChugimDbContext context)
        {
            _context = context;
        }

        public async Task<List<StudentCourse>> GetAllByStudentIdAsync(int studentId)
        {
            return await _context.StudentCourses
                .Where(c=>c.StudentId == studentId)
                .Include(sc => sc.Course)
                .ToListAsync();
        }

        public async Task<StudentCourse> GetByIdAsync(int id)
        {
            return await _context.StudentCourses
                .Include(sc => sc.Course)
                .FirstOrDefaultAsync(sc => sc.Id == id);
        }

        public async Task<StudentCourse> AddAsync(StudentCourse studentCourse)
        {
            _context.StudentCourses.Add(studentCourse);
            await _context.SaveChangesAsync();
            return studentCourse;
        }

        public async Task<StudentCourse> UpdateAsync(StudentCourse studentCourse)
        {
            _context.StudentCourses.Update(studentCourse);
            await _context.SaveChangesAsync();
            return studentCourse;
        }

        public async Task DeleteAsync(int id)
        {
            var entity = await _context.StudentCourses.FindAsync(id);
            if (entity != null)
            {
                _context.StudentCourses.Remove(entity);
                await _context.SaveChangesAsync();
            }
        }
    }
}
