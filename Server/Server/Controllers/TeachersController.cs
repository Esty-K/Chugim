using AutoMapper;
using DTO;
using Entities;
using Microsoft.AspNetCore.Mvc;
using Services;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TeachersController : ControllerBase
    {
        private readonly ITeacherService _service;
        private readonly IMapper _mapper;
        private readonly ILogger<TeachersController> _logger;

        public TeachersController(ITeacherService service, IMapper mapper, ILogger<TeachersController> logger)
        {
            _service = service;
            _mapper = mapper;
            _logger = logger;
        }
        
        [HttpGet]
        public async Task<ActionResult<List<TeacherDTO>>> Get()
        {
            _logger.LogInformation("Fetching all teachers");
            var teachers = await _service.GetAllTeachersAsync();
            var dtoList = _mapper.Map<List<Teacher>, List<TeacherDTO>>(teachers);
            _logger.LogInformation("Returning {Count} teachers", dtoList.Count);
            return Ok(dtoList);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<TeacherDTO>> GetById(int id)
        {
            _logger.LogInformation("Fetching teacher with ID {teacherId}", id);
            var teacher = await _service.GetTeacherByIdAsync(id);
            if (teacher == null)
            {
                _logger.LogWarning("teacher with ID {teacherId} not found", id);
                return NotFound();
            }
            var dto = _mapper.Map<Teacher, TeacherDTO>(teacher);
            _logger.LogInformation("Returning teacher with ID {teacherId}", id);
            return Ok(dto);
        }

        [HttpPost]
        public async Task<ActionResult<TeacherDTO>> Post(TeacherDTO dto)
        {
            _logger.LogInformation("Creating new teacher: {teacherName}", dto.Name);
            var entity = _mapper.Map<TeacherDTO, Teacher>(dto);
            var createdEntity = await _service.CreateTeacherAsync(entity);
            var createdDto = _mapper.Map<Teacher, TeacherDTO>(createdEntity);
            _logger.LogInformation("Created teacher with ID {teacherId}", createdDto.TeacherId);
            return CreatedAtAction(nameof(GetById), new { id = createdDto.TeacherId }, createdDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<TeacherDTO>> Put(int id, TeacherDTO dto)
        {
            _logger.LogInformation("Updating teacher with ID {teacherId}", id);
            var entity = _mapper.Map<TeacherDTO, Teacher>(dto);
            var updatedEntity = await _service.UpdateTeacherAsync(id, entity);
            if (updatedEntity == null)
            {
                _logger.LogWarning("teacher with ID {teacherId} not found for update", id);
                return NotFound();
            }
            var updatedDto = _mapper.Map<Teacher, TeacherDTO>(updatedEntity);
            _logger.LogInformation("Updated teacher with ID {teacherId}", id);
            return Ok(updatedDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            _logger.LogInformation("Deleting teacher with ID {teacherId}", id);
            var result = await _service.DeleteTeacherAsync(id);
            if (!result)
            {
                _logger.LogWarning("teacher with ID {teacherId} not found for deletion", id);
                return NotFound();
            }
            _logger.LogInformation("Deleted teacher with ID {teacherId}", id);
            return NoContent();
        }
    }
}
