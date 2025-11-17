using AutoMapper;
using DTO;

using Entities;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Logging;
using Services;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CoursesController : ControllerBase
    {
        private readonly ICourseService _service;
        private readonly IMapper _mapper;
        private readonly ILogger<CoursesController> _logger;

        public CoursesController(ICourseService service, IMapper mapper, ILogger<CoursesController> logger)
        {
            _service = service;
            _mapper = mapper;
            _logger = logger;
        }

        [HttpGet]
        public async Task<ActionResult<List<CourseDTO>>> GetAll()
        {
            _logger.LogInformation("Fetching all courses");
            var courses = await _service.GetAllCoursesAsync();
            var dtoList = _mapper.Map< List < Course> ,List <CourseDTO>>(courses);
            _logger.LogInformation("Returning {Count} courses", dtoList.Count);
            return Ok(dtoList);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CourseDTO>> GetById(int id)
        {
            _logger.LogInformation("Fetching course with ID {CourseId}", id);
            var course = await _service.GetCourseByIdAsync(id);
            if (course == null)
            {
                _logger.LogWarning("Course with ID {CourseId} not found", id);
                return NotFound();
            }
            var dto = _mapper.Map<Course,CourseDTO>(course);
            _logger.LogInformation("Returning course with ID {CourseId}", id);
            return Ok(dto);
        }

        [HttpPost]
        public async Task<ActionResult<CourseDTO>> Create(CourseDTO dto)
        {
            _logger.LogInformation("Creating new course: {CourseName}", dto.Name);
            var entity = _mapper.Map<CourseDTO,Course>(dto);
            var createdEntity = await _service.CreateCourseAsync(entity);
            var createdDto = _mapper.Map<Course,CourseDTO>(createdEntity);
            _logger.LogInformation("Created course with ID {CourseId}", createdDto.CourseId);
            return CreatedAtAction(nameof(GetById), new { id = createdDto.CourseId }, createdDto);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<CourseDTO>> Update(int id, CourseDTO dto)
        {
            _logger.LogInformation("Updating course with ID {CourseId}", id);
            var entity = _mapper.Map<CourseDTO, Course>(dto);
            var updatedEntity = await _service.UpdateCourseAsync(id, entity);
            if (updatedEntity == null)
            {
                _logger.LogWarning("Course with ID {CourseId} not found for update", id);
                return NotFound();
            }
            var updatedDto = _mapper.Map<Course,CourseDTO>(updatedEntity);
            _logger.LogInformation("Updated course with ID {CourseId}", id);
            return Ok(updatedDto);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            _logger.LogInformation("Deleting course with ID {CourseId}", id);
            var result = await _service.DeleteCourseAsync(id);
            if (!result)
            {
                _logger.LogWarning("Course with ID {CourseId} not found for deletion", id);
                return NotFound();
            }
            _logger.LogInformation("Deleted course with ID {CourseId}", id);
            return NoContent();
        }
    }
}
