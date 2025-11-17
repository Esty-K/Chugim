using AutoMapper;
using DTO;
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
    public class StudentsController : ControllerBase
    {
        private readonly IStudentService _service;
        private readonly IMapper _mapper;
        private readonly ILogger<FamiliesController> _logger;



        public StudentsController(IStudentService service,IMapper mapper, ILogger<FamiliesController> logger)
        {
            _service = service;
            _mapper = mapper;
            _logger = logger;
        }

        [HttpGet("{familyId}")]
        public async Task<ActionResult<List<StudentDTO>>> GetStudentsByFamilyId(int familyId)
        {
            var students = await _service.GetStudentsByFamilyIdAsync(familyId);

            if (students == null || !students.Any())
            {
                _logger.LogWarning("No students found.");
                return NotFound("No students found.");
            }

            var studentsDTO = _mapper.Map< List <Student> ,List <StudentDTO>>(students);
            _logger.LogInformation("students retrieved successfully.");
            return Ok(studentsDTO);
        }


    }
}
