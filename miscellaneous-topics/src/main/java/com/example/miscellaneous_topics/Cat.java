package com.example.miscellaneous_topics;

import org.springframework.stereotype.Component;

@Component


    public class Cat implements Animal {
    
        @Override
        public void eat(){
            System.out.println(" Cat eat");
        }
  

}
