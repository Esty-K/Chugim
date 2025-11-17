using System;
using System.Collections.Generic;

namespace Server.Models;

public partial class Family
{
    public int FamilyId { get; set; }

    public string LastName { get; set; } = null!;

    public string? Street { get; set; }

    public string? Number { get; set; }

    public string? HomePhone { get; set; }

    public string? MobileFather { get; set; }

    public string? MobileMother { get; set; }

    public virtual Payment? Payment { get; set; }

    public virtual ICollection<Student> Students { get; set; } = new List<Student>();
}
