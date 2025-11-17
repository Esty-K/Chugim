using System;
using System.Collections.Generic;

namespace Server.Models;

public partial class Student
{
    public int StudentId { get; set; }

    public int FamilyId { get; set; }

    public string FirstName { get; set; } = null!;

    public string? Idnumber { get; set; }

    public DateOnly? BirthDate { get; set; }

    public string? Class { get; set; }

    public int? ClassNumber { get; set; }

    public virtual Family Family { get; set; } = null!;

    public virtual ICollection<StudentCourse> StudentCourses { get; set; } = new List<StudentCourse>();
}
