// 프로그래머스 - 모의고사
const pattern1 = [1, 2, 3, 4, 5];
const pattern2 = [2, 1, 2, 3, 2, 4, 2, 5];
const pattern3 = [3, 3, 1, 1, 2, 2, 4, 4, 5, 5];

const correctAnswerCnt = (answers, pattern) => {
  let index = 0;
  let answerCnt = 0;
  for (let i = 0; i < answers.length; i++) {
    if (answers[i] === pattern[index]) {
      answerCnt++;
    }

    if (index === pattern.length - 1) {
      index = 0;
    } else {
      index++;
    }
  }

  return answerCnt;
};

function solution(answers) {
  const answer = [];
  let answer1Cnt = correctAnswerCnt(answers, pattern1);
  let answer2Cnt = correctAnswerCnt(answers, pattern2);
  let answer3Cnt = correctAnswerCnt(answers, pattern3);

  const maxCnt = Math.max(answer1Cnt, answer2Cnt, answer3Cnt);

  [answer1Cnt, answer2Cnt, answer3Cnt].forEach((num, i) => {
    if (num === maxCnt) {
      answer.push(i + 1);
    }
  });

  return answer;
}
