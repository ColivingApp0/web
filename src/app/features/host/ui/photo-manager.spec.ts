import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HostPhotoManager } from './photo-manager';

describe('HostPhotoManager', () => {
  function setup(): { fixture: ComponentFixture<HostPhotoManager>; host: HTMLElement } {
    TestBed.configureTestingModule({ imports: [HostPhotoManager] });
    const fixture = TestBed.createComponent(HostPhotoManager);
    fixture.detectChanges();
    return { fixture, host: fixture.nativeElement as HTMLElement };
  }

  function chooseFiles(host: HTMLElement, files: File[]): void {
    const input = host.querySelector<HTMLInputElement>('#photo-files');
    if (!input) throw new Error('No se encontró el input de archivos.');
    Object.defineProperty(input, 'files', { value: files, configurable: true });
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }

  it('emite las imágenes válidas seleccionadas para subirlas', () => {
    const { fixture, host } = setup();
    const emitted: File[][] = [];
    fixture.componentInstance.upload.subscribe((files) => emitted.push(files));
    const image = new File(['png'], 'foto.png', { type: 'image/png' });

    chooseFiles(host, [image]);
    fixture.detectChanges();

    const button = Array.from(host.querySelectorAll('button')).find((candidate) =>
      candidate.textContent?.includes('Subir 1 foto'),
    );
    expect(button?.disabled).toBe(false);
    button?.click();

    expect(emitted).toHaveLength(1);
    expect(emitted[0][0].name).toBe('foto.png');
  });

  it('rechaza archivos que no son imagen o superan 5 MB', () => {
    const { fixture, host } = setup();

    chooseFiles(host, [new File(['doc'], 'cv.pdf', { type: 'application/pdf' })]);
    fixture.detectChanges();
    expect(host.textContent).toContain('Solo se admiten imágenes JPG, PNG o GIF.');

    const oversized = new File([new Uint8Array(5 * 1024 * 1024 + 1)], 'grande.png', {
      type: 'image/png',
    });
    chooseFiles(host, [oversized]);
    fixture.detectChanges();
    expect(host.textContent).toContain('Cada imagen debe pesar como máximo 5 MB.');
    expect(host.querySelector<HTMLButtonElement>('button[disabled]')).not.toBeNull();
  });
});
