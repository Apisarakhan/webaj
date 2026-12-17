import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

test('แสดงชื่อและตำแหน่งของอาจารย์ในหน้าแรก', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { level: 1 });
  expect(heading).toHaveTextContent(/ชโลธร/);
  expect(screen.getByText(/ประวัติการศึกษา/i)).toBeInTheDocument();
});

test('สามารถสลับแท็บไปยังผลงานวิชาการและเปิดดู Citation ได้', () => {
  render(<App />);

  const pubTab = screen.getByRole('button', { name: /ผลงานวิชาการ/i });
  fireEvent.click(pubTab);

  const firstPaper = screen.getByText(/SIFT-Based Depth Estimation/i);
  expect(firstPaper).toBeInTheDocument();

  fireEvent.click(firstPaper);
  const dialog = screen.getByRole('dialog');
  expect(dialog).toBeInTheDocument();
  expect(within(dialog).getByText(/Full Citation/i)).toBeInTheDocument();
});
