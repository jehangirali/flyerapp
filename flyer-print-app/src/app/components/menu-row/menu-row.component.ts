import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Product } from '../../models/flyer.model';
import { DESCRIPTION_STYLE, RowLayout } from '../../layout/menu-row-layout';
import { formatPrice } from '../../layout/format.util';

/** Average glyph width (as a fraction of font-size) for the bold condensed menu font. */
const CHAR_WIDTH_FACTOR = 0.58;

@Component({
  selector: 'app-menu-row',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './menu-row.component.html',
  styleUrl: './menu-row.component.css',
})
export class MenuRowComponent {
  @Input({ required: true }) layout!: RowLayout;
  @Input({ required: true }) product!: Product;

  readonly descriptionStyle = DESCRIPTION_STYLE;
  readonly formatPrice = formatPrice;

  /**
   * Long dish names would otherwise wrap onto a second line and collide with the next
   * absolutely-positioned row, so - like the original template's ".fit" spans - we
   * horizontally compress (never enlarge) the name to keep it on a single line.
   */
  get dishNaturalWidth(): number {
    return this.product.name.length * this.layout.fontSize * CHAR_WIDTH_FACTOR;
  }

  get dishScale(): number {
    return Math.min(1, this.layout.dishWidth / this.dishNaturalWidth);
  }
}

