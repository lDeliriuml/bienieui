import {AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy} from '@angular/core';
import {Subscription} from 'rxjs';
import {debounceTime} from 'rxjs/operators';
import {SpinnerService} from '../../service/spinner.service';

@Component({
  selector: 'app-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css']
})
export class SpinnerComponent implements AfterViewInit, OnDestroy {
  loadingSubscription: Subscription;
  delayTime: number = 300;

  constructor(private spinnerService: SpinnerService,
              private elementRef: ElementRef,
              private changeDetectorRef: ChangeDetectorRef) {
  }

  ngAfterViewInit(): void {
    this.elementRef.nativeElement.style.display = 'none';
    this.loadingSubscription = this.spinnerService.spinnerVisibility.pipe(debounceTime(this.delayTime)).subscribe( (status: boolean) => {
        this.elementRef.nativeElement.style.display = status ? 'block' : 'none';
        this.changeDetectorRef.detectChanges();//todo перепроверить зачем тут эжто надо?
      }
    );
  }

  ngOnDestroy(): void {
    this.loadingSubscription.unsubscribe();
  }

}
