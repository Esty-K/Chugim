using AutoMapper;
using Entities;
using Microsoft.AspNetCore.Mvc;
using Repositories;
using Services;
using System.Collections.Generic;
// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FamiliesController : ControllerBase
    {
        private readonly IFamilyService _service;
        private readonly IMapper _mapper;
        private readonly ILogger<FamiliesController> _logger;



        public FamiliesController(IFamilyService service,IMapper mapper, ILogger<FamiliesController> logger)
        {
            _service = service;
            _mapper = mapper;
            _logger = logger;
        }
        // GET: api/<FamiliesController>
        [HttpGet]
        public async Task<ActionResult<List<FamilyDTO>>> GetAll()
        {
            var families = await _service.GetAllAsync();

            if (families == null || !families.Any())
            {
                _logger.LogWarning("No families found.");
                return NotFound("No families found.");
            }

            var familiesDTO = _mapper.Map< List < Family > ,List <FamilyDTO>>(families);
            _logger.LogInformation("Families retrieved successfully.");
            return Ok(familiesDTO);
        }


    }
}
