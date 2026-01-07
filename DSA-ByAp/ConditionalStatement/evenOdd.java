package ConditionalStatement;
import java.util.*;
public class evenOdd {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
         System.out.print("Enter a number: ");
        int num = sc.nextInt();
        if(num % 2 == 0) {
            System.out.println("number is even");
        } else {
            System.out.println("Number is odd");
        }
    }
}
