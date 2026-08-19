import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
    standalone: true,
    selector: "app-accueil",
    templateUrl: "./accueil.html",  
    imports: [RouterLink], 
})

export class Accueil {
  constructor() {}
}