using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace DTO
{
    public record StudentDTO(
        int StudentId,
        int FamilyId,
        string FirstName,
        string? Idnumber,
        DateOnly? BirthDate,
        string? Class,
        int? ClassNumber
    );


}
