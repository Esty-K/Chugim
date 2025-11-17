using Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Repositories
{
    public class FamilyRepository : IFamilyRepository
    {
        private readonly ChugimDbContext _context;

        public FamilyRepository(ChugimDbContext context)
        {
            _context = context;
        }

        public async Task<Family> AddFamilyAsync(Family family)
        {
            _context.Families.Add(family);
            await _context.SaveChangesAsync();
            return family;
        }
        public async Task<List<Family>> GetAllAsync()
        {
            return await _context.Families.ToListAsync();
        }

    }
}
