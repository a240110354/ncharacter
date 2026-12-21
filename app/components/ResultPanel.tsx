"use client";

import { Citation } from "../lib/extract";
import { StoredResult } from "../lib/storage";

const fieldLabels: Record<string, string> = {
  name: "姓名",
  age: "年龄",
  gender: "性别",
  appearance: "外貌",
  personality: "性格",
  outfit: "服饰",
  other: "其他",
};

export default function ResultPanel({
  result,
  citations,
}: {
  result: StoredResult;
  citations: Citation[];
}) {
  return (
    <>
      {result.error ? <p className="error">{result.error}</p> : null}
      {result.imageUrl ? (
        <div className="panel preview">
          <h2>生成结果</h2>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={result.imageUrl} alt="生成的人物肖像" />
        </div>
      ) : null}
      <div className="panel">
        <h2>原文引证</h2>
        {citations.length === 0 ? (
          <p className="muted">暂无引证片段，请输入人物描述并点击提取。</p>
        ) : (
          citations.map((c, i) => (
            <p className="cite-item" key={`${c.field}-${i}`}>
              <span className="cite-field">【{fieldLabels[c.field] ?? c.field}】</span>
              <mark>{c.text}</mark>
            </p>
          ))
        )}
      </div>
    </>
  );
}
