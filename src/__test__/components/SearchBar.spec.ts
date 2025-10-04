import { mount } from "@vue/test-utils";
import SearchBar from "@/components/SearchBar.vue";
import { describe, expect, it } from "vitest";

describe("SearchBar", () => {
    it("emite update:modelValue al escribir", async () => {
        const wrapper = mount(SearchBar, { props: { modelValue: "" } });
        await wrapper.find("input").setValue("squi");
        expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["squi"]);
    });

    it("aplica sticky cuando sticky=true", () => {
        const wrapper = mount(SearchBar, { props: { modelValue: "", sticky: true, offset: 16 } });
        expect(wrapper.get(".search_pk").classes()).toContain("search_pk--sticky");
    });
});
