  public class Main {

    static interface F {
        int apply(int x) throws Exception;
    }

    public static int run(F f) {
        try {
            return f.apply(3);
        } catch (Exception e) {
            return 7;
        }
    }

    public static void main(String[] args) {

        F f = (x) -> {
            if (x > 2) {
                throw new Exception();
            }
            return x * 2;
        };

        System.out.print(run(f) + run((int n) -> n + 9));
    }

}

/* 풀이 과정
 1. run(f) 실행
  - f.apply(3) 실행 -> 3 > 2 true문이 실행되어 Error가 발생하여 10번 라인 catch문이 실행되어 7을 return 그래서 fun(f) = 7
 
 2. run((int n) -> n + 9) 람다 함수를 인자로 넘겨서 run 함수 실행 3 + 9 반환

 정답: 7 + 12 = 19 

*/