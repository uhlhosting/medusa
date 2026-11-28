// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import en from "../../../../i18n/translations/en.json"

vi.mock("react-i18next", () => ({
  Trans: () => null,
  useTranslation: () => ({
    t: (key: string, options?: Record<string, string>) => {
      const value =
        key.split(".").reduce<any>((value, part) => value?.[part], en) ?? key

      return value.replace(
        /{{(\w+)}}/g,
        (_: string, name: string) => options?.[name] ?? ""
      )
    },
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

  it("should include the section title in the expand button name", () => {
    render(<JsonViewSection data={{ id: "prod_1" }} title="Metadata" />)

    expect(screen.getByRole("button", { name: "Expand Metadata" })).toBeTruthy()
  })
})
