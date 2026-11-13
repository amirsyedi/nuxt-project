<!-- app/pages/misc/history.vue -->
<template>
  <MainSpinner
    fullScreen
    :is-loading="isLoading"
    size="53px"
    color="#3498db"
    thickness="6px"
  />
  <MainModal
    v-model="isModalOpen"
    title="User Details"
    subtitle=""
    size="2xl"
  >
    <ModalUserData
      :prop-id-user="userId"
      :view-mode="viewMode"
      :refresh-users="refresh"
    />
  </MainModal>

  <div v-if="showForm">
    <UserData
      :prop-id-user="userId"
      :view-mode="viewMode"
      :refresh-users="refresh"
      @back-to-list="backToList"
    />
  </div>

  <div v-if="!showForm">
    <section>
      <MainCard class="mb-2">
        <MainBreadcrumb />
        <DynamicForm
          v-model="formDataCarian"
          :schema="formSchemaCarian"
          @form-submit="searchUsers"
          :form-data="formDataCarian"
        />
        <div class="flex justify-center gap-2 mt-4">
          <button
            type="button"
            class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
            @click="searchUsers"
          >
            Search
          </button>
          <button
            type="button"
            class="px-4 py-2 text-sm font-medium text-white bg-orange-600 rounded-md hover:bg-orange-700"
            @click="resetSearch"
          >
            Reset
          </button>
        </div>
      </MainCard>
      <MainCard>
        <div class="flex justify-end">
          <button
            type="button"
            class="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
            @click="addUser"
          >
            Add User
          </button>
        </div>
        <DynamicList
          title="Records"
          :schema="myTableSchema"
          :data="myTableData"
          :actions="listActions"
          :per-page="10"
          :badge="false"
          @refresh="refresh"
          class="mt-2"
        />
      </MainCard>
    </section>
  </div>
</template>

<script setup>

import { onMounted, ref } from "vue";

import UserData from "./user-data.vue";
import ModalUserData from "./modal-user-data.vue";
import { useApi } from "../../../services/users.js";

const { getUsers, deleteUser } = useApi();
const isModalOpen = ref(false);
const userId = ref(null);
const viewMode = ref("");
const allUsers = ref([]);
const myTableData = ref([]);
const isLoading = ref(false);
const showForm = ref(false);
const formDataCarian = ref({ ic_number: null, full_name: null });

const normalize = (value) => String(value ?? "").trim().toLowerCase();

const searchUsers = () => {
  const idKeyword = normalize(formDataCarian.value.ic_number);
  const nameKeyword = normalize(formDataCarian.value.full_name);
  myTableData.value = allUsers.value.filter(
    (user) =>
      normalize(user.ic_number).includes(idKeyword) &&
      normalize(user.full_name).includes(nameKeyword),
  );
};

const resetSearch = () => {
  formDataCarian.value = { ic_number: null, full_name: null };
  myTableData.value = allUsers.value;
};

const getList = async () => {
  const users = await getUsers();
  allUsers.value = Array.isArray(users) ? users : users ? [users] : [];
  searchUsers();
};

const refresh = () => getList();

const addUser = () => {
  userId.value = null;
  viewMode.value = "";
  showForm.value = true;
};

const backToList = () => {
  showForm.value = false;
  isModalOpen.value = false;
};

const deleteData = async (id) => {
  isLoading.value = true;
  try {
    await deleteUser(id).then((res) => {
      console.log("deleteUser", res);
      isLoading.value = false;
      refresh();
    });
  } catch (error) {
    console.error(error);
    isLoading.value = false;
  }
};

const myTableSchema = ref([
  // { key: "id", label: "ID", isMono: true, isBold: true },
  {
    key: "ic_number",
    label: "ID",
    isMono: true,
  },
  {
    key: "full_name",
    label: "Name",
    isMono: true,
  },
  {
    key: "email",
    label: "Email",
    isMono: true,
  },
  {
    key: "department",
    label: "Department",
    isMono: true,
  },
  {
    key: "category",
    label: "Category",
    isMono: true,
  },
  {
    key: "role",
    label: "Role",
    // type: "badge",
    // color: "success",
    isMono: true,
  },
]);

const listActions = [
  {
    name: "view",
    label: "Details",
    variant: "primary",
    icon: "view",
    iconOnly: true,
    handler: (row) => {
      userId.value = row.id;
      viewMode.value = "view";
      isModalOpen.value = true;
    },
  },
  {
    name: "edit",
    label: "Edit",
    variant: "success",
    icon: "edit",
    iconOnly: true,
    hide: (row) => row.ic_number === "super_admin",
    handler: (row) => {
      userId.value = row.id;
      viewMode.value = "";
      isModalOpen.value = true;
    },
  },
  {
    name: "delete",
    label: "Drop",
    variant: "danger",
    icon: "delete",
    iconOnly: true,
    hide: (row) => row.ic_number === "super_admin",
    handler: async (rowItem) => {
      // if (confirm(`Are you sure to delete data?`)) {
      await deleteData(rowItem.id);
      // }
    },
  },
];

const formSchemaCarian = ref({
  // title: "Search Users",
  fieldSets: [
    {
      legend: "Search",
      colGroups: [
        {
          colwidth: 6,
          fields: [
            {
              name: "ic_number",
              label: "User ID",
              type: "text",
            },
          ],
        },
        {
          colwidth: 6,
          fields: [
            {
              name: "full_name",
              label: "Name",
              type: "text",
            },
          ],
        },
      
      ],
    },
  ],
});

onMounted(getList);
</script>
