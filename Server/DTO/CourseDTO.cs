namespace DTO;

    public record CourseDTO(
         int CourseId ,        
         string Name ,     
         string? Day ,          
         string? Hour ,         
         string? TargetClass ,  
         decimal? Price ,      
         string? TeacherName ,      
         decimal? TeacherPayment,
         int? LessonsCount,
         int? Months
         );


public record GetCourseDTO(
     int CourseId,
     string Name,
     int Months);
