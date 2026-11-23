// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import en from "../../../../i18n/translations/en.json"
import { SidebarContext } from "../../../../providers/sidebar-provider/sidebar-context"

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) =>
      key.split(".").reduce<any>((value, part) => value?.[part], en) ?? key,
  }),
}))

import { ToggleSidebar } from "../shell"

describe("ToggleSidebar", () => {
  afterEach(() => {
    cleanup()
  })

  it("should give the desktop and mobile sidebar toggles an accessible name", () => {
    const toggle = vi.fn()

    render(
      <SidebarContext.Provider value={{ desktop: true, mobile: false, toggle }}>
        <ToggleSidebar />
      </SidebarContext.Provider>
    )

    const [desktop, mobile] = screen.getAllByRole("button", {
      name: "Toggle sidebar",
    })

    fireEvent.click(desktop)
    fireEvent.click(mobile)

    expect(toggle.mock.calls).toEqual([["desktop"], ["mobile"]])
  })
})
