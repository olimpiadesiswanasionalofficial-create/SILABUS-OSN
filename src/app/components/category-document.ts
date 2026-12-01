import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {FilteredCategoryResult, OFFICIAL_ASSETS} from '../data/olympiad-utils';
import {QuestionCard} from './question-card';
import {RichText} from './rich-text';

@Component({
  selector: 'app-category-document',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatIconModule, RichText, QuestionCard],
  template: `
    <article
      [id]="'kategori-' + result().document.id"
      class="bg-white border border-slate-300 rounded-lg shadow-sm overflow-hidden"
    >
      @if (result().showOverviewAndMatrix) {
        <!-- Kop Surat Resmi (Official PDF Letterhead Layout) -->
        <div class="p-4 sm:p-8 lg:p-10 border-b border-slate-200 bg-white">
          <div class="border-2 border-[#0f294d] bg-white">
            <!-- Kop Surat Main Row -->
            <div
              class="p-4 sm:px-6 sm:py-5 grid grid-cols-1 md:grid-cols-[100px_1fr_108px] items-center gap-4 text-center"
            >
              <!-- Mobile Dual Logos Row -->
              <div class="flex md:hidden items-center justify-center gap-6">
                <img
                  [src]="assets.logoLkp"
                  alt="Logo LKP Prestasi Nusantara"
                  referrerpolicy="no-referrer"
                  class="h-16 w-auto object-contain"
                />
                <img
                  [src]="assets.logoAtma"
                  alt="Logo ATMA Asesmen Talenta Muda Akademik"
                  referrerpolicy="no-referrer"
                  class="h-16 w-auto object-contain"
                />
              </div>

              <!-- Desktop Left Logo -->
              <div class="hidden md:flex items-center justify-center">
                <img
                  [src]="assets.logoLkp"
                  alt="Logo LKP Prestasi Nusantara"
                  referrerpolicy="no-referrer"
                  class="h-24 w-auto object-contain"
                />
              </div>

              <!-- Institution Identity Text -->
              <div class="space-y-1">
                <p class="text-[11px] sm:text-xs font-bold tracking-wider text-amber-800">
                  {{ result().document.institutionHeader.superTitle }}
                </p>
                <h2
                  class="font-serif text-xl sm:text-2xl lg:text-[26px] font-bold tracking-tight text-[#0f294d] leading-tight"
                >
                  {{ result().document.institutionHeader.institutionName }}
                </h2>
                <p class="text-xs sm:text-sm font-bold tracking-wide text-[#1e3a8a]">
                  {{ result().document.institutionHeader.programName }}
                </p>
                <p class="text-xs sm:text-[13px] italic text-slate-600">
                  {{ result().document.institutionHeader.motto }}
                </p>
              </div>

              <!-- Desktop Right Logo -->
              <div class="hidden md:flex items-center justify-center">
                <img
                  [src]="assets.logoAtma"
                  alt="Logo ATMA Asesmen Talenta Muda Akademik"
                  referrerpolicy="no-referrer"
                  class="h-24 w-auto object-contain"
                />
              </div>
            </div>

            <!-- Reference Logos Strip (Matches PDF Page 1 Strip) -->
            <div
              class="border-t border-slate-300 bg-slate-50/70 px-4 py-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5"
            >
              <span class="text-[11px] font-bold tracking-wide text-slate-700 text-center">
                {{ result().document.institutionHeader.referenceLabel }}
              </span>
              <div class="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
                <img
                  [src]="assets.logoTutWuri"
                  alt="Logo Tut Wuri Handayani Kemendikdasmen"
                  referrerpolicy="no-referrer"
                  class="h-8 sm:h-9 w-auto object-contain"
                />
                <img
                  [src]="assets.logoRumahPendidikan"
                  alt="Logo Rumah Pendidikan"
                  referrerpolicy="no-referrer"
                  class="h-7 sm:h-8 w-auto object-contain"
                />
                <img
                  [src]="assets.logoPuspresnas"
                  alt="Logo Puspresnas Pusat Prestasi Nasional"
                  referrerpolicy="no-referrer"
                  class="h-7 sm:h-8 w-auto object-contain"
                />
              </div>
            </div>
          </div>

          <!-- Formal Document Title & Subtitle -->
          <div class="mt-7 sm:mt-8 text-center max-w-3xl mx-auto">
            <h3
              class="text-lg sm:text-2xl font-bold tracking-tight text-slate-950 text-balance leading-snug"
            >
              {{ result().document.documentTitle }}
            </h3>
            <p class="mt-2 text-sm sm:text-base font-semibold text-slate-700">
              {{ result().document.documentSubtitle }}
            </p>
            <div class="mt-4 flex flex-wrap items-center justify-center gap-3 no-print">
              <a
                [href]="result().document.pdfUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0f294d] hover:text-white bg-slate-100 hover:bg-[#0f294d] border border-slate-300 rounded-md px-4 py-2 min-h-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294d] whitespace-nowrap shrink-0"
              >
                <mat-icon class="text-[18px]! w-[18px]! h-[18px]! leading-[18px]!">picture_as_pdf</mat-icon>
                <span>Buka PDF Asli {{ result().document.tabLabel }} ({{ result().document.totalPages }} Halaman)</span>
              </a>
            </div>
          </div>

          <!-- Formal Metadata Specification Table -->
          <div class="mt-7 border border-slate-300 overflow-hidden">
            <dl class="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-300">
              @for (item of result().document.metadataRows; track item.label; let idx = $index) {
                <div
                  class="grid grid-cols-[138px_1fr] sm:grid-cols-[165px_1fr] text-sm"
                  [class.md:border-t]="idx >= 2"
                  [class.md:border-slate-300]="idx >= 2"
                >
                  <dt class="px-3.5 py-2.5 sm:px-4 sm:py-3 font-bold text-slate-900 bg-slate-100 border-r border-slate-300">
                    {{ item.label }}
                  </dt>
                  <dd class="px-3.5 py-2.5 sm:px-4 sm:py-3 text-slate-800 bg-white">
                    {{ item.value }}
                  </dd>
                </div>
              }
            </dl>
          </div>

          <!-- Kerangka Desain Asesmen -->
          <div class="mt-6 border border-slate-300 border-t-2 border-t-[#0f294d] bg-slate-50/70 p-4 sm:p-6">
            @if (result().document.frameworkTitle) {
              <h4 class="text-sm sm:text-base font-bold text-[#0f294d] mb-2">
                {{ result().document.frameworkTitle }}
              </h4>
            }
            <p class="font-serif text-[15px] sm:text-base leading-relaxed text-slate-800">
              <app-rich-text [segments]="result().document.frameworkSegments" />
            </p>
          </div>
        </div>
      }

      <!-- Subjects: Silabus, Kisi-Kisi & Contoh Soal -->
      <div class="p-4 sm:p-8 lg:p-10 space-y-10 sm:space-y-12">
        @for (item of result().subjects; track item.section.key) {
          <section
            [id]="'section-' + result().document.id + '-' + item.section.key"
            class="scroll-mt-20"
          >
            <!-- Subject Banner (Navy with Gold Accent Line, matching PDF) -->
            <div
              class="bg-[#0f294d] text-white border-b-2 border-amber-500 px-4 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-2"
            >
              <h3 class="text-sm sm:text-base font-bold tracking-wide">
                {{ item.section.heading }}
              </h3>
              <span class="text-xs text-amber-200 font-semibold tabular-nums">
                {{ result().document.tabLabel }}
              </span>
            </div>

            <!-- A. Silabus & Kisi-Kisi -->
            @if (item.syllabusRows.length > 0) {
              <div class="mt-5">
                <h4 class="text-sm sm:text-base font-bold text-[#0f294d] mb-3">
                  {{ item.section.syllabusSubheading }}
                </h4>

                <!-- Desktop Table (md and up) -->
                <div class="hidden md:block border border-slate-300 overflow-hidden bg-white">
                  <table class="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr class="bg-[#0f294d] text-white text-xs sm:text-[13px]">
                        <th class="py-3 px-3.5 font-semibold w-12 text-center border-r border-white/20">
                          {{ item.section.tableHeaders.no }}
                        </th>
                        <th class="py-3 px-4 font-semibold w-[18%] border-r border-white/20">
                          {{ item.section.tableHeaders.domain }}
                        </th>
                        <th class="py-3 px-4 font-semibold w-[36%] border-r border-white/20">
                          {{ item.section.tableHeaders.submateri }}
                        </th>
                        <th class="py-3 px-4 font-semibold w-[30%] border-r border-white/20">
                          {{ item.section.tableHeaders.indikator }}
                        </th>
                        <th class="py-3 px-3.5 font-semibold w-[12%] text-center">
                          {{ item.section.tableHeaders.bobot }}
                        </th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-300 align-top">
                      @for (row of item.syllabusRows; track row.no) {
                        <tr class="hover:bg-slate-50/70 transition-colors">
                          <td class="py-3.5 px-3.5 text-center font-bold text-slate-900 tabular-nums border-r border-slate-300">
                            {{ row.no }}
                          </td>
                          <td class="py-3.5 px-4 font-bold text-slate-900 border-r border-slate-300">
                            {{ row.domain }}
                          </td>
                          <td class="py-3.5 px-4 text-slate-800 leading-relaxed border-r border-slate-300">
                            <app-rich-text [segments]="row.submateri" />
                          </td>
                          <td class="py-3.5 px-4 text-slate-800 leading-relaxed border-r border-slate-300">
                            <app-rich-text [segments]="row.indikator" />
                          </td>
                          <td class="py-3.5 px-3.5 text-center font-mono text-xs font-semibold text-[#0f294d] tabular-nums whitespace-nowrap">
                            {{ row.bobot }}
                          </td>
                        </tr>
                      }
                    </tbody>
                  </table>
                </div>

                <!-- Mobile Structured Cards (< md) -->
                <div class="md:hidden space-y-3">
                  @for (row of item.syllabusRows; track row.no) {
                    <article class="border border-slate-300 rounded-lg p-4 bg-white">
                      <div class="flex items-start justify-between gap-3 pb-2.5 border-b border-slate-200">
                        <div class="flex items-baseline gap-2">
                          <span class="font-mono text-xs font-bold text-[#0f294d] tabular-nums">
                            0{{ row.no }}.
                          </span>
                          <h5 class="text-sm font-bold text-slate-950 leading-snug">
                            {{ row.domain }}
                          </h5>
                        </div>
                        <span class="font-mono text-xs font-semibold text-[#0f294d] tabular-nums shrink-0">
                          {{ row.bobot }}
                        </span>
                      </div>

                      <div class="mt-3 space-y-2.5 text-[13.5px] leading-relaxed">
                        <div>
                          <p class="text-xs font-semibold text-slate-500 mb-0.5">
                            {{ item.section.tableHeaders.submateri }}
                          </p>
                          <p class="text-slate-800">
                            <app-rich-text [segments]="row.submateri" />
                          </p>
                        </div>
                        <div class="pt-2 border-t border-slate-200">
                          <p class="text-xs font-semibold text-slate-500 mb-0.5">
                            {{ item.section.tableHeaders.indikator }}
                          </p>
                          <p class="text-slate-800">
                            <app-rich-text [segments]="row.indikator" />
                          </p>
                        </div>
                      </div>
                    </article>
                  }
                </div>
              </div>
            }

            <!-- B. Contoh Soal HOTS -->
            @if (item.questions.length > 0) {
              <div class="mt-6">
                <h4 class="text-sm sm:text-base font-bold text-[#0f294d] mb-3">
                  {{ item.section.questionsSubheading }}
                </h4>
                <div class="space-y-4">
                  @for (q of item.questions; track q.id) {
                    <app-question-card
                      [question]="q"
                      [showAnswerGlobal]="showAnswers()"
                    />
                  }
                </div>
              </div>
            }
          </section>
        }

        <!-- 6. Matriks Rekapitulasi Spesifikasi Ujian -->
        @if (result().showOverviewAndMatrix) {
          <section
            [id]="'matriks-' + result().document.id"
            class="pt-4 border-t border-slate-300 scroll-mt-20"
          >
            <div class="bg-[#0f294d] text-white border-b-2 border-amber-500 px-4 py-3 sm:px-5 sm:py-3.5">
              <h3 class="text-sm sm:text-base font-bold tracking-wide">
                {{ result().document.matrixHeading }}
              </h3>
            </div>

            <!-- Desktop Matrix Table -->
            <div class="hidden md:block mt-4 border border-slate-300 overflow-hidden bg-white">
              <table class="w-full text-left border-collapse text-sm">
                <thead>
                  <tr class="bg-[#0f294d] text-white text-xs sm:text-[13px]">
                    <th class="py-3 px-4 font-semibold border-r border-white/20">
                      {{ result().document.matrixHeaders.mataPelajaran }}
                    </th>
                    <th class="py-3 px-4 font-semibold border-r border-white/20">
                      {{ result().document.matrixHeaders.jumlahSoal }}
                    </th>
                    <th class="py-3 px-4 font-semibold border-r border-white/20">
                      {{ result().document.matrixHeaders.komposisiBentuk }}
                    </th>
                    <th class="py-3 px-4 font-semibold border-r border-white/20">
                      {{ result().document.matrixHeaders.distribusiKognitif }}
                    </th>
                    <th class="py-3 px-4 font-semibold">
                      {{ result().document.matrixHeaders.durasiUjian }}
                    </th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-300">
                  @for (row of result().document.matrixRows; track row.mataPelajaran) {
                    <tr class="hover:bg-slate-50/70 transition-colors">
                      <td class="py-3 px-4 font-bold text-slate-900 border-r border-slate-300">
                        {{ row.mataPelajaran }}
                      </td>
                      <td class="py-3 px-4 text-slate-800 tabular-nums border-r border-slate-300">
                        {{ row.jumlahSoal }}
                      </td>
                      <td class="py-3 px-4 text-slate-800 tabular-nums border-r border-slate-300">
                        {{ row.komposisiBentuk }}
                      </td>
                      <td class="py-3 px-4 text-slate-800 tabular-nums border-r border-slate-300">
                        {{ row.distribusiKognitif }}
                      </td>
                      <td class="py-3 px-4 font-bold text-[#0f294d] tabular-nums whitespace-nowrap">
                        {{ row.durasiUjian }}
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>

            <!-- Mobile Matrix Cards -->
            <div class="md:hidden mt-4 space-y-3">
              @for (row of result().document.matrixRows; track row.mataPelajaran) {
                <article class="border border-slate-300 rounded-lg p-4 bg-white">
                  <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
                    <h4 class="text-sm font-bold text-slate-950">
                      {{ row.mataPelajaran }}
                    </h4>
                    <span class="font-mono text-xs font-bold text-[#0f294d] tabular-nums">
                      {{ row.durasiUjian }}
                    </span>
                  </div>
                  <dl class="mt-2.5 grid grid-cols-1 gap-1.5 text-[13px]">
                    <div class="flex justify-between gap-3">
                      <dt class="text-slate-500">{{ result().document.matrixHeaders.jumlahSoal }}</dt>
                      <dd class="font-medium text-slate-800 text-right tabular-nums">{{ row.jumlahSoal }}</dd>
                    </div>
                    <div class="flex justify-between gap-3">
                      <dt class="text-slate-500">{{ result().document.matrixHeaders.komposisiBentuk }}</dt>
                      <dd class="font-medium text-slate-800 text-right tabular-nums">{{ row.komposisiBentuk }}</dd>
                    </div>
                    <div class="flex justify-between gap-3">
                      <dt class="text-slate-500">{{ result().document.matrixHeaders.distribusiKognitif }}</dt>
                      <dd class="font-medium text-slate-800 text-right tabular-nums">{{ row.distribusiKognitif }}</dd>
                    </div>
                  </dl>
                </article>
              }
            </div>

            <!-- Official Attribution Footer with Stempel Resmi -->
            <div
              class="mt-8 pt-6 border-t border-slate-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <div class="text-sm text-slate-800 leading-relaxed space-y-0.5">
                <p class="font-bold text-slate-950">
                  {{ result().document.officialFooter.establishedLabel }}
                </p>
                <p>{{ result().document.officialFooter.committeeLabel }}</p>
                <p class="font-bold text-[#0f294d]">
                  {{ result().document.officialFooter.organizationLabel }}
                </p>
                <p class="pt-2 text-xs text-slate-500">
                  {{ result().document.runningHeaderFooter }}
                </p>
              </div>

              <div class="flex items-center gap-4 self-end sm:self-center shrink-0">
                <img
                  [src]="assets.stempelLkp"
                  alt="Stempel Resmi LKP Prestasi Nusantara"
                  referrerpolicy="no-referrer"
                  class="w-24 h-24 sm:w-28 sm:h-28 object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </section>
        }
      </div>
    </article>
  `,
})
export class CategoryDocumentView {
  readonly result = input.required<FilteredCategoryResult>();
  readonly showAnswers = input<boolean>(true);
  readonly assets = OFFICIAL_ASSETS;
}
