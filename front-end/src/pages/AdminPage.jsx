import { useState } from "react";
import { TabView, TabPanel } from "primereact/tabview";
import Banner from "../components/common/Banner";
import AdminOverview from "../components/admin/adminOverview";
import UsersPanel from "../components/admin/UsersPanel";
import UserModal from "../components/admin/UserModal";
import CreateManagerModal from "../components/admin/createManagerModal";

const tabs = ["overview", "users"];

const AdminPage = ({ initial = "overview" }) => {
    const [active, setActive] = useState(Math.max(0, tabs.indexOf(initial)));
    const [modal, setModal] = useState(null);
    const [version, setVersion] = useState(0);    const reload = () => setVersion((value) => value + 1);

    return (
        <>
            <Banner title="Quản trị" />
            <div className="container py-10">
                <TabView activeIndex={active} onTabChange={(event) => setActive(event.index)}
                    renderActiveOnly={false}
                    panelContainerClassName="[&>.p-hidden]:hidden">
                    <TabPanel header="Tổng quan">
                        <AdminOverview goTo={(name) => setActive(tabs.indexOf(name))}
                            onCreate={() => setModal({ type: "create" })} />
                    </TabPanel>
                    <TabPanel header="Người dùng">
                        <UsersPanel key={version}
                            onOpen={(id) => setModal({ type: "user", id })}
                            onCreate={() => setModal({ type: "create" })} />
                    </TabPanel>
                </TabView>
            </div>

            {modal?.type === "user" && (
                <UserModal key={modal.id} id={modal.id} onClose={() => setModal(null)} onChanged={reload} />
            )}
            {modal?.type === "create" && (
                <CreateManagerModal onClose={() => setModal(null)}
                    onCreated={(created) => { reload(); setModal({ type: "user", id: created.id }); }} />
            )}
        </>
    );
};

export default AdminPage;
