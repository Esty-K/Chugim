
namespace Services
{
    public interface IExcelImportService
    {
        Task ImportExcelAsync(Stream excelStream);
    }
}