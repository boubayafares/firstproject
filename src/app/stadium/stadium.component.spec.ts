import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StadiumComponent } from './stadium.component';

describe('StadiumComponent', () => {
    let component: StadiumComponent;
    let fixture: ComponentFixture<StadiumComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [StadiumComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(StadiumComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have 22 players', () => {
        expect(component.players().length).toBe(22);
    });

    it('should have a ball', () => {
        expect(component.ball()).toBeDefined();
    });

    it('should toggle 3d mode', () => {
        expect(component.is3d()).toBe(false);
        component.toggle3d();
        expect(component.is3d()).toBe(true);
    });

    it('should have a scoreboard', () => {
        expect(component.homeScore()).toBe(0);
        expect(component.awayScore()).toBe(0);
    });

    it('should increment time', () => {
        expect(component.matchTime()).toBe(0);
        component.simulateStep();
        expect(component.matchTime()).toBeGreaterThan(0);
    });
});
