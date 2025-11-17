using System;
using System.Collections.Generic;

namespace Entities;

public partial class Course
{
    public int CourseId { get; set; }

    public string Name { get; set; } = null!;

    public decimal? Price { get; set; }

    public string? Day { get; set; }

    public string? TargetClass { get; set; }

    public int? LessonsCount { get; set; }

    public int? TeacherId { get; set; }

    public decimal? TeacherPayment { get; set; }

    public string? Hour { get; set; }

    public int? Months { get; set; }

    public virtual Teacher? Teacher { get; set; }
    public virtual ICollection<StudentCourse> StudentCourses { get; set; } = new List<StudentCourse>();

}
