using System;
using System.Collections.Generic;

namespace Server.Models;

public partial class StudentCourse
{
    public int Id { get; set; }

    public int StudentId { get; set; }

    public int CourseId { get; set; }

    public bool? Transportation { get; set; }

    public string? Comments { get; set; }

    public decimal? Discount { get; set; }

    public int? NumOfMonths { get; set; }

    public virtual Course Course { get; set; } = null!;

    public virtual Student Student { get; set; } = null!;
}
