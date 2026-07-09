import {Component, OnInit} from '@angular/core';
import {DEFAULT_FOOTER_LOGO_SIZE} from "../../../../app.constant";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  readonly imgSize: number = DEFAULT_FOOTER_LOGO_SIZE;
  year: Date;

  constructor() {
  }

  ngOnInit(): void {
    this.year = new Date();
  }
}
