import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ja from "@/i18n/dictionaries/ja";
import { LessonSearch, type SearchableLesson } from "./lesson-search";

const lessons: SearchableLesson[] = [
  { id: "a-01", href: "/ja/learn/a/tokens", title: "トークンとは", summary: "文章を刻む単位。", track: "AI基礎" },
  { id: "b-01", href: "/ja/learn/b/injection", title: "プロンプトインジェクション", summary: "読んだものを命令だと思う。", track: "AIエージェント" },
];
const labels = ja.lessonSearch;

function setup() {
  render(<LessonSearch lessons={lessons} labels={labels} />);
  return { user: userEvent.setup(), box: screen.getByRole("searchbox", { name: labels.label }) };
}

describe("LessonSearch", () => {
  it("lists nothing until something is typed", async () => {
    const { user, box } = setup();
    expect(screen.queryAllByRole("link")).toHaveLength(0);
    expect(screen.getByRole("status")).toHaveTextContent("");
    await user.type(box, "  ");
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });

  it("matches the title, summary and track, and announces the count", async () => {
    const { user, box } = setup();
    await user.type(box, "ぷろんぷと");
    expect(screen.getByRole("link")).toHaveAttribute("href", "/ja/learn/b/injection");
    expect(screen.getByRole("status")).toHaveTextContent("1件");
    await user.clear(box);
    await user.type(box, "刻む");
    expect(screen.getByRole("link")).toHaveAttribute("href", "/ja/learn/a/tokens");
    await user.clear(box);
    await user.type(box, "AI");
    expect(screen.getAllByRole("link")).toHaveLength(2);
  });

  it("offers a way out when nothing matches and returns focus to the field", async () => {
    const { user, box } = setup();
    await user.type(box, "zzz");
    expect(screen.getByText(labels.noMatch, { exact: false })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: labels.clear }));
    expect(box).toHaveValue("");
    expect(box).toHaveFocus();
  });
});
