// గమనిక: ఇక్కడ 'persistent' అనే పదం యాడ్ చేశాము
persistent actor {
  
  // Course Type Definition
  public type CourseDetails = {
    id: Text;
    title: Text;
    description: Text;
    duration: Text;
    overview: Text;
    keyTopics: [Text];
    outcomes: [Text];
  };

  public type InstituteInfo = {
    mission: Text;
    teachingApproach: Text;
    teamExpertise: Text;
    background: Text;
  };

  // 1. Get Course Details
  public query func getCourse(courseId: Text) : async CourseDetails {
    return {
      id = courseId;
      title = if (courseId == "java_full_stack") "Java Full Stack" else "Python Full Stack";
      description = "Learn full stack development from scratch.";
      duration = "6 Months";
      overview = "A complete guide to becoming a professional developer.";
      keyTopics = ["Java", "Spring Boot", "React", "SQL"];
      outcomes = ["Build Web Apps", "Get Certified"];
    };
  };

  // 2. Get Institute Info
  public query func getInstituteInfo() : async InstituteInfo {
    return {
      mission = "To empower students with tech skills.";
      teachingApproach = "Practical and project-based learning.";
      teamExpertise = "Industry veterans with 10+ years exp.";
      background = "Established in 2024.";
    };
  };

  // 3. Submit Contact Form
  public func submitContactForm(name: Text, email: Text, message: Text) : async () {
    return;
  };
};