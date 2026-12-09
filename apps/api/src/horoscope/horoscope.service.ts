import { Injectable } from '@nestjs/common';

// தமிழ் ஜாதகப் பொருத்தத்திற்கான 10 பொருத்தங்கள் (Dasama Porutham)
export interface PoruthamResult {
  rasi: boolean;
  nakshatram: boolean;
  gana: boolean;
  mithunam: boolean;
  yoni: boolean;
  dina: boolean;
  rajju: boolean;
  vedha: boolean;
  vasya: boolean;
  mahendra: boolean;
  totalScore: number;
  message: string;
}

@Injectable()
export class HoroscopeService {
  calculatePorutham(
    boyRasi: string, boyNakshatram: string,
    girlRasi: string, girlNakshatram: string
  ): PoruthamResult {
    
    // இது ஒரு எளிய உதாரணம். உண்மையான ஜாதக கணக்கீட்டிற்கு
    // நட்சத்திரம் மற்றும் ராசிக்கான கணித சூத்திரங்கள் தேவை.
    // தற்போது ஒரு Mock/Placeholder அளவீட்டு முறையைப் பயன்படுத்துகிறோம்.

    const isRasiMatch = boyRasi === girlRasi;
    const isNakshatraMatch = boyNakshatram === girlNakshatram;

    // உதாரணத்திற்கு 10-ல் எத்தனை பொருந்துகிறது என்று கணக்கிடுவோம்
    let score = 0;
    if (isRasiMatch) score += 2;
    if (isNakshatraMatch) score += 2;
    score += 6; // Default basic score

    return {
      rasi: isRasiMatch,
      nakshatram: isNakshatraMatch,
      gana: true, // Mock values
      mithunam: true,
      yoni: true,
      dina: true,
      rajju: true,
      vedha: true,
      vasya: true,
      mahendra: true,
      totalScore: score,
      message: score >= 6 ? 'Good Match (நல்ல பொருத்தம்)' : 'Average Match (சராசரி பொருத்தம்)',
    };
  }
}
