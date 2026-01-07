import java.util.*;
public class input2 {
    public static void main(String[] args) {
        int[] marks = new int[100];
        System.out.println("Enter the marks of phy, che and math");
        Scanner sc = new Scanner(System.in);
        marks[0] = sc.nextInt();
        marks[1] = sc.nextInt();
        marks[2] = sc.nextInt();

        System.out.println("phy : " + marks[0]);
        System.out.println("che : " + marks[1]);
        System.out.println("math : " + marks[3]);

        int persentage = (marks[0] + marks[1] + marks[2]) / 3;
        System.out.println("persentage = " + persentage + "%");
    }
}
