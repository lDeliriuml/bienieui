import * as FileSaver from 'file-saver';

export class FileAction {
  public static downloadFile(fileName: string, data: Blob): void {
    FileSaver.saveAs(data, fileName);
  }
  public static openPdfFileOnNewTab(filename: string, data: Blob): void {
    const fileType = filename.split('.').pop();
    if (fileType != 'pdf') {
      this.downloadFile(filename, data);
      return;
    }
    window.open(URL.createObjectURL(data), filename);
  }

  public static openPdfFileOnNewTabFromAssets(filePath: string): void {
    window.open(filePath, 'NewInst');
  }
}
