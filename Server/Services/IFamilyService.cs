using Entities;

namespace Repositories
{
    public interface IFamilyService
    {
        Task<List<Family>> GetAllAsync();
    }
}