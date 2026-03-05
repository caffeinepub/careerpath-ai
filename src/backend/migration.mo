import Map "mo:core/Map";
import Text "mo:core/Text";
import Principal "mo:core/Principal";

module {
  type OldAssessmentResult = {
    sessionId : Text;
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
    topMatches : [OldCareerMatch];
  };

  type OldCareerMatch = {
    careerName : Text;
    matchPercentage : Nat;
    careerProfile : OldCareerProfile;
  };

  type OldCareerProfile = {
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

  type OldActor = {
    results : Map.Map<Text, OldAssessmentResult>;
  };

  type NewAssessmentResult = {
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
    topMatches : [NewCareerMatch];
  };

  type NewCareerMatch = {
    careerName : Text;
    matchPercentage : Nat;
    careerProfile : NewCareerProfile;
  };

  type NewCareerProfile = {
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

  type NewActor = {
    results : Map.Map<Text, NewAssessmentResult>;
  };

  public func run(old : OldActor) : NewActor {
    let newResults = old.results.map<Text, OldAssessmentResult, NewAssessmentResult>(
      func(_id, oldResult) {
        { oldResult with userId = null };
      }
    );
    { results = newResults };
  };
};
