function checkGrade(score){
    if(score >= 70 &&  score <= 100){
        alert("Grade: A");
    
    }else if (score >= 69 && score <= 69){
        alert("Grade: B");
    }else if (score >= 50 && score <= 59){
        alert("Grade: C");
    }else if (score >= 45 && score <= 49){
        alert("Grade: D");
    }else if (score >= 0 && score <= 44){
        alert("Grade: F");
    }
  }
        

let userScore = prompt(" Enter your score:");
checkGrade(Number(userScore));
