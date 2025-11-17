

namespace DTO
{

    public record StudentCoursesDTO(
        int Id,
        int StudentId,
        int CourseId,
        bool? Transportation,
        string? Comments,
        decimal? Discount,
        int? NumOfMonths
    );
    public record GetStudentCoursesDTO(
    int Id,
    int StudentId,
    string CourseName,
    int CourseId,
    bool? Transportation,
    string? Comments,
    decimal? Discount,
    int? NumOfMonths
);
}
