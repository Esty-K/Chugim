using AutoMapper;
using DTO;
using Entities;
using Microsoft.AspNetCore.Mvc;
using Services;

namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StudentCoursesController : ControllerBase
    {
        private readonly IStudentCourseService _service;
        private readonly IMapper _mapper;
        private readonly ILogger<StudentCoursesController> _logger;

        public StudentCoursesController(IStudentCourseService service, ILogger<StudentCoursesController> logger, IMapper mapper)
        {
            _service = service;
            _mapper = mapper;
            _logger = logger;
        }

        [HttpGet("student/{studentId}")]
        public async Task<ActionResult<List<GetStudentCoursesDTO>>> GetAllByStudentId(int studentId)
        {
            var StudentCourses = await _service.GetAllByStudentIdAsync(studentId);
            if (StudentCourses == null || !StudentCourses.Any())
            {
                _logger.LogWarning("No StudentCourses found.");
                return NotFound("No StudentCourses found.");
            }
            var StudentCoursesDTO = _mapper.Map<List<StudentCourse>,List<GetStudentCoursesDTO>>(StudentCourses);
            _logger.LogInformation("StudentCourses retrieved successfully.");
            return Ok(StudentCoursesDTO);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<GetStudentCoursesDTO>> GetById(int id)
        {
            var result = await _service.GetByIdAsync(id);
            if (result == null)
            {
                _logger.LogWarning("StudentCourse with ID {Id} not found.", id);
                return NotFound();
            }
            var studentCourseDTO=_mapper.Map< StudentCourse, GetStudentCoursesDTO>(result);
            return Ok(studentCourseDTO);
        }

        [HttpPost]
        public async Task<ActionResult<StudentCoursesDTO>> Create(StudentCoursesDTO dto)
        {
            var studentCourse = _mapper.Map<StudentCoursesDTO, StudentCourse>(dto);
            var created = await _service.AddAsync(studentCourse);
            if (created != null)
            {
                var studentCourseDTO = _mapper.Map<StudentCourse, StudentCoursesDTO>(created);
                _logger.LogInformation("StudentCourse created successfully.");
                return CreatedAtAction(nameof(GetById), new { id = studentCourseDTO.Id }, studentCourseDTO);
            }
            return BadRequest();
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<StudentCoursesDTO>> Update(int id, StudentCoursesDTO dto)
        {
            var studentCourse = _mapper.Map<StudentCoursesDTO, StudentCourse>(dto);
            var updated = await _service.UpdateAsync(id,studentCourse);
            if (updated == null)
            {
                _logger.LogWarning("StudentCourse with ID {Id} not found for update.", id);
                return NotFound();

            }  
            var studentCourseDTO = _mapper.Map<StudentCourse, StudentCoursesDTO>(updated);
                _logger.LogInformation("StudentCourse created successfully.");
            return Ok(studentCourseDTO);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _service.DeleteAsync(id);
            if (!success)
            {
                _logger.LogWarning("StudentCourse with ID {Id} not found for deletion.", id);
                return NotFound();
            }
            _logger.LogInformation("StudentCourse with ID {Id} deleted successfully.", id);
            return NoContent();
        }
    }
}
