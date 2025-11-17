using Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Repositories
{
    public class FamilyService : IFamilyService
    {
        private readonly IFamilyRepository _familyRepo;

        public FamilyService(IFamilyRepository familyRepo)
        {
            _familyRepo = familyRepo;
        }

        public async Task<List<Family>> GetAllAsync()

        {
            return await _familyRepo.GetAllAsync();
        }

    }
}
