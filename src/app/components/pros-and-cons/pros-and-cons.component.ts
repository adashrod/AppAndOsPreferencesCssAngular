import { Component, input } from "@angular/core";

@Component({
    selector: "app-pros-and-cons",
    standalone: true,
    imports: [],
    templateUrl: "./pros-and-cons.component.html",
    styleUrl: "./pros-and-cons.component.css"
})
export class ProsAndConsComponent {
    public readonly pros = input.required<string[]>();
    public readonly cons = input.required<string[]>();
}
