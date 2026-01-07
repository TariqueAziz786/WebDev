package ConditionalStatement;

public class largestof3 {
    public static void main(String[] args) {
        int a = 2;
        int b = 4;
        int c = 3;
        if(a >= b  && a >= c) {
            System.out.println("largest is a");
        }
        else if(b >= c) {
            System.out.println("largest is b");
        }else {
            System.out.println(" largest is c");
        }
    }
}
