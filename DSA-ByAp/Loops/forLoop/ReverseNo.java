package Loops.forLoop;
import java.util.*;
public class ReverseNo {
    public static void main(String[] args) {
        int n = 10899;
        while(n > 0) {
            int lastDig = n % 10;
            System.out.print(lastDig+ " ");
            n = n/10;
        }
        System.out.println();    }
}
