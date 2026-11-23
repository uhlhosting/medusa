// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import en from "../../../../i18n/translations/en.json"

vi.mock("react-i18next", () => ({
  Trans: () => null,
  useTranslation: () => ({
    t: (key: string) =>
      key.split(".").reduce<any>((value, part) => value?.[part], en) ?? key,
  }),
}))

import { JsonViewSection } from "../json-view-section"

describe("JsonViewSection", () => {
  afterEach(() => {
    cleanup()
  })

  it("should give the expand button an accessible name", () => {
    render(<JsonViewSection data={{ id: "prod_1" }} />)

    expect(screen.getByRole("button", { name: "Expand JSON" })).toBeTruthy()
  })
})
