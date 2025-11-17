using Azure.Core;
using DTO;
using Microsoft.AspNetCore.Mvc;
using Services;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ExcelImportController : ControllerBase
    {
        private readonly IExcelImportService _excelService;

        public ExcelImportController(IExcelImportService excelService)
        {
            _excelService = excelService;
        }

        [HttpPost("import")]
        [Consumes("multipart/form-data")]

        public async Task<IActionResult> ImportExcel([FromForm] ExcelImportRequestDTO request)
        {
            var file = request.File;
            if (file == null || file.Length == 0)
                return BadRequest("No file uploaded.");

            try
            {
                using var stream = file.OpenReadStream();
                await _excelService.ImportExcelAsync(stream);
                return Ok("Excel imported successfully.");
            }
            catch (Exception ex)
            {
                return BadRequest($"Error importing Excel: {ex.Message}");
            }
        }
    }
    }
