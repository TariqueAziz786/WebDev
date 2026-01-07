package com.example.miscellaneous_topics;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.stereotype.Component;


@SpringBootApplication
public class MiscellaneousTopicsApplication  {

	private Animal animal;
	public MiscellaneousTopicsApplication(@Qualifier("cat") Animal animal){
		this.animal = animal;
	}

	public static void main(String[] args) {
		SpringApplication.run(MiscellaneousTopicsApplication.class, args);
	}
		@Bean
		public CommandLineRunner commandLineRunner(){
			return args ->{
				System.out.println("Hello for command line runner");
				System.out.println(" This method is ");

				animal.eat();
			};
		}

}

