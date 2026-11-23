// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import en from "../../../../i18n/translations/en.json"

vi.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) =>
      key.split(".").reduce<any>((value, part) => value?.[part], en) ?? key,
  }),
}))

vi.mock("../../../../hooks/api", () => ({
  notificationQueryKeys: { list: () => ["notifications"] },
  useMe: () => ({ user: undefined }),
  useNotifications: () => ({ notifications: [] }),
}))

vi.mock("../../../../hooks/use-resource-permissions", () => ({
  useNotificationPermissions: () => ({ canRead: true }),
}))

vi.mock("../../../../lib/client", () => ({
  sdk: {},
}))

vi.mock("../../../common/infinite-list", () => ({
  InfiniteList: () => null,
}))

vi.mock("../../../common/file-preview", () => ({
  FilePreview: () => null,
}))

import { Notifications } from "../notifications"

describe("Notifications", () => {
  afterEach(() => {
    cleanup()
  })

  it("should give the notifications trigger an accessible name", () => {
    render(<Notifications />)

    expect(screen.getByRole("button", { name: "Notifications" })).toBeTruthy()
  })
})
