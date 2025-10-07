import { Component, OnInit } from '@angular/core';
import { FaceSnapG1 } from './face-snap-g1/face-snap-g1'; 
import { FaceSnap } from './models/face-snap.model';
import { NgFor } from '@angular/common'; // ← ADD THIS


@Component({
  selector: 'app-root',     
  standalone: true,    
  imports: [FaceSnapG1, NgFor], // ← ADD NgFor HERE       
  templateUrl: './app.html',
  styleUrls: ['./app.scss']        
})
export class App implements OnInit {
  faceSnaps: FaceSnap[] = []; // ← CHANGE TO ARRAY
           

  ngOnInit() {  
    this.faceSnaps = [ // ← INITIALIZE AS ARRAY
                   
    new FaceSnap(
      'Archibald',
      'Mon meilleur ami depuis tout petit !',
      'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg',
      new Date(),
      0                              
    ),
    // ADD THESE TWO
    new FaceSnap(
      'Mountain View',
      'Une vue magnifique !',
      'https://cdn.pixabay.com/photo/2015/12/01/20/28/road-1072823_1280.jpg',
      new Date(),
      5
    ),

    new FaceSnap(
      'Beach Sunset',
      'Coucher de soleil paradisiaque',
      'https://cdn.pixabay.com/photo/2017/01/20/00/30/maldives-1993704_1280.jpg',
      new Date(),
      10
    )
  ];
  }
}
