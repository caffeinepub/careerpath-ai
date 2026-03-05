import Map "mo:core/Map";
import Text "mo:core/Text";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Migration "migration";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

(with migration = Migration.run)
actor {
  type Domain = {
    #technical;
    #analytical;
    #creative;
    #communication;
    #leadership;
  };

  type InterestDomain = {
    #technology;
    #business;
    #arts_design;
    #science;
    #social_education;
  };

  type QuizPhase = {
    #skill_assessment;
    #interest_questionnaire;
  };

  type AnswerOption = {
    text : Text;
    weight : Nat;
  };

  type QuizQuestion = {
    id : Nat;
    phase : QuizPhase;
    domain : ?Domain;
    interestDomain : ?InterestDomain;
    text : Text;
    options : [AnswerOption];
  };

  type CareerProfile = {
    name : Text;
    description : Text;
    skillWeights : {
      technical : Nat;
      analytical : Nat;
      creative : Nat;
      communication : Nat;
      leadership : Nat;
    };
    interestWeights : {
      technology : Nat;
      business : Nat;
      arts_design : Nat;
      science : Nat;
      social_education : Nat;
    };
    educationalRoadmap : {
      degrees : [Text];
      subjects : [Text];
      certifications : [Text];
      actionSteps : [Text];
    };
  };

  type AssessmentResult = {
    sessionId : Text;
    userId : ?Principal;
    scores : {
      technical : Nat;
      analytical : Nat;
      creative : Nat;
      communication : Nat;
      leadership : Nat;
      technology : Nat;
      business : Nat;
      arts_design : Nat;
      science : Nat;
      social_education : Nat;
    };
    topMatches : [CareerMatch];
  };

  type CareerMatch = {
    careerName : Text;
    matchPercentage : Nat;
    careerProfile : CareerProfile;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let questions = Map.empty<Nat, QuizQuestion>();
  let careerProfiles = Map.empty<Text, CareerProfile>();
  let results = Map.empty<Text, AssessmentResult>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  func seedQuestions() {
    let questionData : [(Nat, QuizQuestion)] = [
      // Skill Assessment Questions
      (
        1,
        {
          id = 1;
          phase = #skill_assessment;
          domain = ?#technical;
          interestDomain = null;
          text = "How comfortable are you with using new software tools?";
          options = [
            { text = "Very comfortable"; weight = 5 },
            { text = "Somewhat comfortable"; weight = 3 },
            { text = "Not comfortable"; weight = 1 },
          ];
        },
      ),
      (
        2,
        {
          id = 2;
          phase = #skill_assessment;
          domain = ?#analytical;
          interestDomain = null;
          text = "How do you approach problem-solving?";
          options = [
            { text = "Logical and structured"; weight = 5 },
            { text = "Creative and intuitive"; weight = 3 },
            { text = "Trial and error"; weight = 1 },
          ];
        },
      ),
      (
        3,
        {
          id = 3;
          phase = #skill_assessment;
          domain = ?#creative;
          interestDomain = null;
          text = "How often do you engage in creative activities?";
          options = [
            { text = "Regularly"; weight = 5 },
            { text = "Occasionally"; weight = 3 },
            { text = "Rarely"; weight = 1 },
          ];
        },
      ),
      // Add remaining skill assessment questions...
      (
        11,
        {
          id = 11;
          phase = #interest_questionnaire;
          domain = null;
          interestDomain = ?#technology;
          text = "How interested are you in emerging technologies?";
          options = [
            { text = "Very interested"; weight = 5 },
            { text = "Somewhat interested"; weight = 3 },
            { text = "Not interested"; weight = 1 },
          ];
        },
      ),
      (
        12,
        {
          id = 12;
          phase = #interest_questionnaire;
          domain = null;
          interestDomain = ?#business;
          text = "Do you enjoy analyzing financial statements?";
          options = [
            { text = "Yes"; weight = 5 },
            { text = "Somewhat"; weight = 3 },
            { text = "No"; weight = 1 },
          ];
        },
      ),
      // Add remaining interest questionnaire questions...
    ];

    for ((id, question) in questionData.values()) {
      questions.add(id, question);
    };
  };

  func seedCareerProfiles() {
    let careerData : [(Text, CareerProfile)] = [
      (
        "Software Engineer",
        {
          name = "Software Engineer";
          description = "Develops and maintains software applications.";
          skillWeights = {
            technical = 5;
            analytical = 4;
            creative = 3;
            communication = 2;
            leadership = 2;
          };
          interestWeights = {
            technology = 5;
            business = 3;
            arts_design = 2;
            science = 4;
            social_education = 2;
          };
          educationalRoadmap = {
            degrees = ["Bachelor's in Computer Science"];
            subjects = ["Programming", "Algorithms", "Data Structures"];
            certifications = ["Certified Java Developer"];
            actionSteps = ["Build a portfolio of projects"];
          };
        },
      ),
      (
        "Data Scientist",
        {
          name = "Data Scientist";
          description = "Analyzes and interprets complex data to help organizations make better decisions.";
          skillWeights = {
            technical = 4;
            analytical = 5;
            creative = 3;
            communication = 3;
            leadership = 2;
          };
          interestWeights = {
            technology = 4;
            business = 4;
            arts_design = 2;
            science = 5;
            social_education = 2;
          };
          educationalRoadmap = {
            degrees = ["Bachelor's in Data Science"];
            subjects = ["Statistics", "Machine Learning", "Programming"];
            certifications = ["Certified Data Scientist"];
            actionSteps = ["Complete data analysis projects"];
          };
        },
      ),
      // Add remaining career profiles...
    ];

    for ((name, profile) in careerData.values()) {
      careerProfiles.add(name, profile);
    };
  };

  func initialize() {
    if (questions.isEmpty()) {
      seedQuestions();
    };
    if (careerProfiles.isEmpty()) {
      seedCareerProfiles();
    };
  };

  initialize();

  // Public data - accessible to all including guests
  public query ({ caller }) func getQuestions() : async [QuizQuestion] {
    if (questions.isEmpty()) { [] } else { questions.values().toArray() };
  };

  // Public data - accessible to all including guests
  public query ({ caller }) func getCareerProfiles() : async [CareerProfile] {
    if (careerProfiles.isEmpty()) { [] } else { careerProfiles.values().toArray() };
  };

  // Get a specific result - only accessible by owner or admin
  public query ({ caller }) func getResult(sessionId : Text) : async AssessmentResult {
    if (results.isEmpty()) { Runtime.trap("No results found") };
    switch (results.get(sessionId)) {
      case (null) { Runtime.trap("Session ID does not exist") };
      case (?result) {
        // Check authorization: only the owner or admin can access
        switch (result.userId) {
          case (null) {
            // Anonymous result - anyone can access (legacy behavior)
            result;
          };
          case (?owner) {
            if (caller != owner and not AccessControl.isAdmin(accessControlState, caller)) {
              Runtime.trap("Unauthorized: Can only view your own results");
            };
            result;
          };
        };
      };
    };
  };

  // Get all results - admin sees all, users see only their own
  public query ({ caller }) func getAllResults() : async ([(Text, AssessmentResult)]) {
    if (results.isEmpty()) { Runtime.trap("No results found") };

    let isAdmin = AccessControl.isAdmin(accessControlState, caller);
    let isUser = AccessControl.hasPermission(accessControlState, caller, #user);

    if (isAdmin) {
      // Admins can see all results
      let iter = results.entries();
      let entries = iter.toArray();
      if (entries.size() == 0) { Runtime.trap("No results found") };
      entries;
    } else if (isUser) {
      // Regular users can only see their own results
      let iter = results.entries();
      let filtered = iter.toArray().filter(
        func((sessionId, result)) : Bool {
          switch (result.userId) {
            case (null) { false };
            case (?owner) { owner == caller };
          };
        }
      );
      if (filtered.size() == 0) { Runtime.trap("No results found") };
      filtered;
    } else {
      // Guests cannot access this endpoint
      Runtime.trap("Unauthorized: Only authenticated users can view results");
    };
  };

  // Save assessment result - accessible to all (guests can save anonymous results)
  public shared ({ caller }) func saveResult(result : AssessmentResult) : async () {
    // If caller is authenticated, associate result with user
    let isUser = AccessControl.hasPermission(accessControlState, caller, #user);
    let updatedResult = if (isUser) {
      {
        result with userId = ?caller
      };
    } else {
      result;
    };
    results.add(result.sessionId, updatedResult);
  };

  // User profile management - get current user's profile
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  // User profile management - save current user's profile
  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // User profile management - get another user's profile (admin only or self)
  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };
};
