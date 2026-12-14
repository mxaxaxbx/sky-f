<template>
  <div
    @click="handleContainerClick"
    @keydown.enter="handleContainerClick"
    @contextmenu="handleContextMenu"
    @dragover="onRootDragOver"
    @dragleave="onRootDragLeave"
    @drop="onDropToRoot"
    :class="[
      'h-full w-full relative',
      isDraggingOverRoot
        ? 'px-4 py-4'
        : 'px-0 py-2 '
    ]"
  >
  <!-- Overlay drag -->
  <div
    v-if="isDraggingOverRoot"
    class="
      absolute inset-0
      flex items-end justify-end
      mx-4 my-4 h-[calc(100%-3rem)] py-4
      rounded-2xl
      border-2 border-dashed border-[var(--color-primary)]
      pointer-events-none
      transition-all duration-200
    ">
    <div
      class="
        flex items-center justify-center
        h-12 mx-auto gap-4
        border border-[var(--border)] rounded-2xl
        bg-[var(--model-bg)] backdrop-blur-md
        shadow-md
      "
    >
      <h1 class="
        text-md text-[var(--text)] font-light
        mx-0 my-2 px-10
      "
    >
    Drop your files to upload to your <span class="ml-1 font-semibold text-[var(--text)]"> {{ dropTargetLabel }}</span>
    </h1>
    </div>
  </div>
    <h1
      class="
        text-xl text-[var(--text)] font-semibold
        mx-0 my-2 px-10 font-alexandria

        sm:mt-6
        hidden sm:block
      "
    >
      Cloud Drive
    </h1>
    <h1 class="
      text-left text-lg font-semibold
      text-[var(--text)]
      mx-4 mt-14 sm:hidden block">
      Cloud Drive
    </h1>

    <!-- loading -->
    <div v-if="loading" class="flex justify-center items-center text-[var(--color-primary)]">
      <i class="fas fa-spinner fa-spin text-2xl"></i>
    </div>

    <!-- if not results -->
    <div v-else-if="!fileResults.data.length && !folderResults.data.length"
      class="flex items center px-0 mx-auto w-full mt-4 sm:px-8">
      <div
        class="
          group
          flex flex-col gap-8 justify-center items-center
          w-full h-[calc(100vh-170px)] ml-2 mx-2 px-4
          border-2 border-[var(--border)] border-dashed
          rounded-2xl

          hover:border-[var(--color-primary)]
          hover:shadow-[0_0_8px_2px_rgba(10,119,243,0.5)]
          transition-colors duration-300
          "
        @dragover.prevent
        @drop="onDropToRoot($event)"
      >
        <svg width="300" height="260" viewBox="0 0 220 260" fill="#fffff" xmlns="http://www.w3.org/2000/svg">
          <!-- luz -->
          <g class="lights">
          <ellipse cx="96.6104" cy="224.696" rx="79.5" ry="14.5" fill="var(--bg-path-secondary)" fill-opacity="0.2"/>
          <path d="M176.109 223.755C176.109 232.283 140.516 239.196 96.6094 239.196C52.7027 239.196 17.1094 232.283 17.1094 223.755C17.1094 216.703 48 89.201 48 89.201C48 89.201 86.8023 89.1963 94.401 89.1963C102 89.1963 141.5 86.1963 141.5 86.1963C141.5 86.1963 176.109 216.703 176.109 223.755Z"
            fill="var(--sun)" fill-opacity="0.5"/>
          </g>
          <!-- nave espacial -->
          <g class="spacesship">
          <path d="M92.6311 34.3746C117.232 31.7957 139.756 33.1275 156.249 37.2734C164.508 39.3496 171.09 42.0915 175.653 45.2715C180.225 48.4579 182.45 51.8427 182.802 55.2004C183.154 58.5581 181.679 62.3308 177.868 66.396C174.064 70.453 168.192 74.4996 160.544 78.2433C145.269 85.7193 123.511 91.694 98.9101 94.2729C74.3088 96.8518 51.784 95.5192 35.2913 91.3732C27.0327 89.2971 20.4497 86.556 15.887 83.3761C11.3152 80.1897 9.08969 76.8049 8.73769 73.4472C8.38571 70.0895 9.86093 66.3168 13.6726 62.2516C17.4766 58.1945 23.3479 54.147 30.9966 50.4033C46.2709 42.9272 68.0298 36.9535 92.6311 34.3746Z"
            fill="var(--spaceship)" stroke="var(--color-primary)" stroke-width="6" stroke-linejoin="round"/>
          <path d="M88.1337 12.6491C110.649 10.2892 130.82 26.5555 133.319 49.0223C133.284 49.0936 133.226 49.2019 133.13 49.3494C132.805 49.8481 132.217 50.537 131.301 51.3773C129.481 53.0467 126.671 55.0332 123.02 57.0156C115.73 60.9727 105.418 64.7345 93.7222 65.9605C82.0265 67.1866 71.1575 65.6452 63.2057 63.2857C59.2224 62.1037 56.0619 60.7431 53.935 59.4874C52.8645 58.8554 52.1468 58.3034 51.7254 57.8828C51.6005 57.7582 51.5207 57.6646 51.4721 57.6021C49.2573 35.1054 65.6185 15.0094 88.1337 12.6491Z"
            fill="var(--spaceship)" stroke="var(--color-primary)" stroke-width="6" stroke-linejoin="round"/>
          <path d="M36.2609 68.3415C36.5151 70.7666 34.7553 72.9386 32.3302 73.1929C29.9051 73.4471 27.7331 71.6872 27.4789 69.2621C27.2246 66.837 28.9845 64.665 31.4096 64.4108C33.8347 64.1566 36.0067 65.9164 36.2609 68.3415Z"
            fill="var(--color-primary)"/>
          <path d="M125.776 75.2927C126.03 77.7178 124.27 79.8898 121.845 80.144C119.42 80.3982 117.248 78.6384 116.994 76.2133C116.739 73.7882 118.499 71.6162 120.924 71.362C123.349 71.1077 125.521 72.8676 125.776 75.2927Z"
            fill="var(--color-primary)"/>
          <path d="M77.4748 80.3562C77.729 82.7813 75.9692 84.9533 73.5441 85.2075C71.119 85.4617 68.9469 83.7019 68.6927 81.2768C68.4385 78.8517 70.1984 76.6797 72.6235 76.4254C75.0486 76.1712 77.2206 77.9311 77.4748 80.3562Z"
            fill="var(--color-primary)"/>
          <path d="M163.601 54.9929C163.855 57.418 162.095 59.59 159.67 59.8442C157.245 60.0984 155.073 58.3386 154.819 55.9135C154.564 53.4884 156.324 51.3164 158.749 51.0622C161.175 50.8079 163.347 52.5678 163.601 54.9929Z"
            fill="var(--color-primary)"/>
          <mask id="mask0_1719_251" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="42" y="117" width="63" height="63">
          <rect x="73.7324" y="117.661" width="43.9892" height="43.9892" transform="rotate(45.6302 73.7324 117.661)" fill="#07CB7D"/>
          </mask>
          </g>

          <!-- icons -->
          <g class="icon-group">

            <!-- music icon -->
            <g class="icon">
              <path d="M166.332 201.57C170.359 201.57 173.624 204.835 173.624 208.862V220.528C173.624 224.555 170.359 227.82 166.332 227.82H154.665C150.638 227.82 147.374 224.555 147.374 220.528V208.862C147.374 204.835 150.638 201.57 154.665 201.57H166.332ZM157.028 209.025V215.952C156.785 215.804 156.532 215.692 156.269 215.618C156.005 215.544 155.719 215.507 155.408 215.507C154.517 215.507 153.754 215.824 153.119 216.459C152.485 217.094 152.167 217.856 152.167 218.747C152.167 219.638 152.484 220.401 153.119 221.036C153.754 221.671 154.517 221.988 155.408 221.988C156.299 221.988 157.062 221.671 157.696 221.036C158.331 220.401 158.648 219.638 158.648 218.747V212.266L165.13 210.99V214.332C164.887 214.183 164.633 214.072 164.37 213.998C164.107 213.924 163.82 213.887 163.51 213.887C162.619 213.887 161.855 214.203 161.221 214.838C160.586 215.473 160.269 216.236 160.269 217.127C160.269 218.018 160.586 218.781 161.221 219.416C161.855 220.051 162.619 220.368 163.51 220.368C164.401 220.368 165.164 220.051 165.799 219.416C166.433 218.781 166.75 218.018 166.75 217.127V207.404L157.028 209.025Z"
                fill="#FF3F85"/>
            </g>

            <!-- document icon -->
            <g class="icon">
              <mask id="mask1_1721_253" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="110" y="197" width="35" height="36">
              <rect x="110" y="197.195" width="35" height="35" fill="#0A77F3"/>
              </mask>
            <g mask="url(#mask1_1721_253)">
              <path d="M131.204 200.695C133.537 200.695 135.728 201.813 137.1 203.699L139.355 206.799C140.261 208.045 140.75 209.546 140.75 211.087V220.821C140.75 224.848 137.485 228.113 133.458 228.113H121.792C117.765 228.113 114.5 224.848 114.5 220.821V207.987C114.5 203.96 117.765 200.695 121.792 200.695H131.204ZM121.792 203.612C119.376 203.612 117.417 205.571 117.417 207.987V220.821C117.417 223.237 119.376 225.196 121.792 225.196H133.458C135.874 225.196 137.833 223.237 137.833 220.821V213.236H134.333C131.917 213.236 129.958 211.278 129.958 208.861V203.612H121.792ZM132.874 208.861C132.874 209.667 133.528 210.319 134.333 210.319H137.763C137.647 209.671 137.388 209.052 136.996 208.514L134.741 205.413C134.26 204.752 133.61 204.248 132.874 203.943V208.861Z"
                fill="#0A77F3"/>
            </g>
              <mask id="mask2_1721_253" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="79" y="197" width="35" height="36">
              <rect x="79" y="197.195" width="35" height="35" fill="#0A77F3"/>
              </mask>
            </g>

            <!-- pdf icon-->
            <g class="icon" mask="url(#mask2_1721_253)">
            <path d="M100.08 201.569C102.413 201.57 104.604 202.575 105.976 204.272L108.231 207.062C109.137 208.184 109.626 209.535 109.626 210.922V221.257C109.626 224.881 106.361 227.819 102.334 227.819H90.668C86.6409 227.819 83.3761 224.881 83.376 221.257V208.132C83.3761 204.508 86.641 201.569 90.668 201.569H100.08ZM91.7598 217.275C91.3131 217.275 90.9263 217.39 90.5996 217.616C90.4376 217.728 90.2943 217.865 90.1699 218.027V217.336H88.3896V224.676H90.1699V222.038C90.3002 222.205 90.4501 222.348 90.6201 222.466C90.9534 222.686 91.3466 222.796 91.7998 222.796C92.3063 222.796 92.7428 222.683 93.1094 222.456C93.4826 222.229 93.7697 221.909 93.9697 221.496C94.1764 221.083 94.2793 220.605 94.2793 220.065C94.2793 219.499 94.1732 219.009 93.96 218.596C93.7534 218.176 93.4599 217.853 93.0801 217.626C92.7068 217.393 92.2664 217.275 91.7598 217.275ZM98.874 218.041C98.7414 217.868 98.5885 217.723 98.4141 217.605C98.0875 217.379 97.6942 217.266 97.2344 217.266C96.7411 217.266 96.3038 217.382 95.9238 217.615C95.5505 217.842 95.2604 218.159 95.0537 218.565C94.8537 218.972 94.7539 219.453 94.7539 220.006C94.7539 220.566 94.8569 221.056 95.0635 221.476C95.2701 221.896 95.5643 222.222 95.9443 222.455C96.3242 222.688 96.767 222.806 97.2734 222.806C97.7266 222.806 98.1137 222.692 98.4336 222.466C98.6007 222.35 98.747 222.208 98.874 222.041V222.735H100.654V215.315H98.874V218.041ZM104.46 215.236C104.067 215.236 103.713 215.309 103.399 215.456C103.086 215.596 102.836 215.803 102.649 216.076C102.47 216.349 102.38 216.686 102.38 217.086V217.586H101.649V218.746H102.38V222.736H104.149V218.746H105.35V217.586H104.149V217.216C104.149 217.089 104.176 216.983 104.229 216.896C104.283 216.803 104.353 216.736 104.439 216.696C104.533 216.656 104.64 216.636 104.76 216.636C104.853 216.636 104.95 216.649 105.05 216.676C105.156 216.702 105.259 216.736 105.359 216.776L105.59 215.446C105.423 215.38 105.24 215.329 105.04 215.296C104.847 215.256 104.653 215.236 104.46 215.236ZM97.7139 218.686C97.9472 218.686 98.1509 218.742 98.3242 218.855C98.4975 218.969 98.6303 219.129 98.7236 219.336C98.8236 219.543 98.874 219.782 98.874 220.056C98.874 220.329 98.8236 220.569 98.7236 220.775C98.6303 220.975 98.4975 221.136 98.3242 221.256C98.1509 221.369 97.9472 221.426 97.7139 221.426C97.4806 221.426 97.2737 221.369 97.0938 221.256C96.9204 221.136 96.7836 220.975 96.6836 220.775C96.5903 220.569 96.544 220.329 96.5439 220.056C96.5439 219.783 96.5904 219.543 96.6836 219.336C96.7836 219.129 96.9205 218.969 97.0938 218.855C97.2737 218.742 97.4805 218.686 97.7139 218.686ZM91.3193 218.646C91.5527 218.646 91.7564 218.706 91.9297 218.826C92.1096 218.939 92.2465 219.099 92.3398 219.306C92.4398 219.512 92.4892 219.749 92.4893 220.016C92.4893 220.282 92.4398 220.519 92.3398 220.726C92.2465 220.932 92.1097 221.096 91.9297 221.216C91.7564 221.329 91.5527 221.386 91.3193 221.386C91.0995 221.386 90.8996 221.329 90.7197 221.216C90.5464 221.102 90.4096 220.942 90.3096 220.735C90.2163 220.522 90.1699 220.282 90.1699 220.016C90.1699 219.742 90.2163 219.506 90.3096 219.306C90.4095 219.099 90.5465 218.939 90.7197 218.826C90.8996 218.706 91.0995 218.646 91.3193 218.646ZM100.876 209.444C100.876 210.169 101.529 210.757 102.334 210.757H106.702C106.666 209.983 106.38 209.235 105.872 208.606L103.617 205.815C102.953 204.993 101.967 204.442 100.876 204.26V209.444Z" fill="#FF3535"/>
            </g>

            <!-- img icon-->
            <g class="icon" mask="url(#mask3_1721_253)">
            <path d="M38.333 201.569C42.3601 201.569 45.625 204.834 45.625 208.861V220.527C45.625 224.554 42.3601 227.819 38.333 227.819H26.667C22.6399 227.819 19.375 224.554 19.375 220.527V208.861C19.375 204.834 22.6399 201.569 26.667 201.569H38.333ZM36.0107 212.608C35.72 212.202 35.1151 212.202 34.8242 212.608L30.335 218.892L27.9941 215.548C27.7039 215.133 27.0892 215.134 26.7988 215.548L23.0967 220.838C22.7584 221.321 23.1034 221.986 23.6934 221.986H41.293C41.8851 221.985 42.2288 221.314 41.8848 220.832L36.0107 212.608ZM26.4434 206.619C25.3283 206.619 24.4239 207.523 24.4238 208.638C24.4238 209.753 25.3282 210.657 26.4434 210.657C27.5585 210.657 28.4629 209.753 28.4629 208.638C28.4628 207.523 27.5585 206.619 26.4434 206.619Z" fill="#07CB7D"/>
            </g>

            <!-- ZIP icon-->
            <g class="icon">
              <path d="M68.0791 201.57C70.4117 201.57 72.6026 202.576 73.9746 204.273L76.2305 207.063C77.1365 208.185 77.625 209.536 77.625 210.923V221.258C77.6249 224.882 74.36 227.82 70.333 227.82H58.667C54.64 227.82 51.3751 224.882 51.375 221.258L51.375 208.133C51.375 205.024 53.7768 202.422 57.001 201.744V202.654H59.001V201.57H68.0791ZM57.2441 215.654C56.8027 215.654 56.413 215.944 56.2861 216.367L55.334 219.541C55.1205 220.253 55.2008 221.021 55.5566 221.674C56.6117 223.608 59.3892 223.608 60.4443 221.674C60.8002 221.021 60.8805 220.253 60.667 219.541L59.7139 216.367C59.587 215.944 59.1975 215.654 58.7559 215.654H57.2441ZM56.2119 220.048C57.3379 219.485 58.6631 219.485 59.7891 220.048L60 220.153C59.9999 221.258 59.1045 222.153 58 222.153C56.8957 222.153 56.0001 221.258 56 220.153L56.2119 220.048ZM57 212.655V214.655H59V212.655H57ZM68.874 209.445C68.8741 210.17 69.5276 210.758 70.333 210.758H74.7012C74.665 209.984 74.3787 209.236 73.8711 208.607L71.6162 205.816C70.9513 204.994 69.9658 204.443 68.874 204.261V209.445ZM57 210.655H59V208.655H57V210.655ZM57 206.656H59V204.656H57V206.656Z"
                fill="#FFC506"/>
            </g>
          </g>
        </svg>
        <p class="text-[var(--text-terceary)] text-center font-semibold text-xl">
          Your space is waiting for something awesome.
        </p>

        <!-- actions desktop-->
        <div class="flex items-center gap-3">

          <!-- Upload button -->
          <label
            v-if="!hideBar"
            for="fileInputBtn"
            class="
              hidden items-center
              bg-[var(--color-primary)]
              border border-[var(--color-primary)]
              text-white text-sm font-medium
              px-2 py-0.5
              rounded-full

              sm:flex
              hover:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]
              focus:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]
              transition-all duration-300 ease-in-out
              cursor-pointer
            "
          >
            <img src="/icon/icon-upload.svg" alt="icon" class="h-5 mr-2 invert brightness-0"/>
            <span>Upload</span>
          </label>

          <!-- New folder-->
          <button
            v-if="!hideBar"
            @click="createFolderModal = true"
            class="
              hidden items-center
              bg-[var(--bg-secondary)]
              border border-[var(--border)]
              text-[var(--text-terceary)] text-sm font-medium
              pl-2 pr-2.5 py-0.5
              grayscale
              rounded-full

              sm:flex
              hover:grayscale-0
              hover:text-[var(--text)]
              hover:bg-[var(--hover-bg)]
              hover:border-[var(--hover-border)]
              hover:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]
              focus:border-[var(--hover-border)]
              focus:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]
              focus:grayscale-0
              transition-all duration-300 ease-in-out
              cursor-pointer
            "
          >
            <img src="/icon/icon-new-folder.svg" alt="icon" class="h-5 mr-2" />
            Create a folder
          </button>
        </div>
      </div>
    </div>

    <!-- folders -->
    <div
      v-if="folderResults.data.length"
      class="
        w-full mx-auto
        py-0 px-2 pt-4

        sm:py-4 sm:px-10
      "
    >
      <div class="flex items-center justify-between mb-4 sm:mb-4">
        <h3 class="
            flex items-center
            font-regular text-left text-sm text-[var(--text-terceary)] truncate
            mb-1 gap-2 mx-2

            sm:text-lg sm:mb-0 sm:font-semibold
          "
        >
          <span>Folders</span>
          <button
            type="button"
            @click="showFolders = !showFolders"
            class="
              text-xs rounded-xl p-1 mt-0.5
              border border-transparent

              hover:border-[var(--color-primary)]
              hover:text-[var(--color-primary)]
              transition-all duration-300"
            :class="showFolders ? 'text-[var(--color-primary)]' : 'grayscale'"
          >
          <img
              :src="showFolders ? '/icon/icon-preview.svg' : '/icon/icon-close-eye.svg'"
              alt="eye icon"
              class="h-5"/>
          </button>
        </h3>
      </div>
      <!-- COMBINED FOLDERS & GROUPS -->
      <Transition name="slide">
        <div
          v-show="showFolders"
          class="block w-full transition-all duration-300 my-4 mx-0 sm:mx-2 sm:my-2 text-[var(--text)]"
        >
          <div
            class="grid sm:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] grid-cols-[repeat(auto-fill,minmax(140px,1fr))] grid-flow-row-dense auto-rows-[40px] w-full gap-4"
            @dragover.prevent
            @drop.prevent.stop="onDropToRoot"
          >
            <!-- group -->
            <div
              v-for="(group, index) in folderGroups"
              :key="group.id"
              class="relative col-span-full sm:col-auto transition-[grid-column] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[grid-column]"
              :style="{
                gridColumn: `span ${groupSizes[group.id]?.spans || 1}`,
                gridRow: `span ${Math.ceil(((groupSizes[group.id]?.height || 100) + 1) / 56)}`
              }"
            >
            <button
              type="button"
              @click.stop="collapseGroup(group.id)"
              title="Collapse group"
              class="
                absolute -top-1.5 -right-1.5 p-1 rounded-full z-10
                flex items-center justify-center
                opacity:30
                bg-[var(--hover-bg)]
                text-xs text-[var(--text-terceary)]
                w-5 h-5

                sm:opacity-0
                sm:bg-transparente

                hover:opacity-100
                hover:border-[var(--color-primary)]
                hover:text-[var(--color-primary)]
                hover:bg-[var(--hover-bg)]
                transition-all duration-200
              "
            >
              <i class="fa-solid fa-xmark"></i>
            </button>
              <div
                ref="groupDivs"

                @dragover.prevent
                @dragenter="onGroupDragEnter(group.id)"
                @dragleave="onGroupDragLeave($event, group.id)"
                @drop="onDropToGroup(group.id, $event)"

                :class="[
                  'group-no-resizer-handle',
                  'flex flex-col border rounded-2xl pt-2 px-1 pb-0 overflow-hidden',
                  'w-full resize-none sm:resize-x sm:min-w-[180px] min-h-[100px]',
                  'transition-[width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[width] relative',

                  draggedGroup === group.id
                    ? `border-transparent
                      bg-[var(--hover-bg)]
                      after:absolute
                      after:-inset-0
                      after:rounded-2xl
                      after:border-2
                      after:border-dashed
                      after:border-[var(--color-primary)]
                      after:pointer-events-none
                      after:content-['']`

                    : 'border-[var(--border)] bg-[var(--bg-secondary)]'
                ]"
              >
                <div
                  class="
                    grid
                    grid-cols-[repeat(auto-fit,70px)]
                    justify-center
                    gap-2
                    w-full relative
                    flex-1
                  "
                >
                  <div
                    v-for="folder in folderResults.data.filter(
                      f => group.folderIds.includes(f.id)
                    )"
                    :key="folder.id"
                    @dragover.prevent
                    @dragenter="onDragEnter(folder.id)"
                    @dragleave="onDragLeave($event, folder.id)"
                    @drop.stop="onDrop(folder, $event)"
                    data-selectable

                    :draggable="true"
                    @dragstart="onDragStart('folder', folder, $event)"
                    @drag="onDragMove($event)"
                    @dragend="onDragEndCleanup()"
                    @click="selectItem($event, 'folder', folder, index)"
                    @keydown.enter="selectItem($event, 'folder', folder, index)"
                    @dblclick="router.push(`/app/folders/${folder.id}`);"
                    @contextmenu.stop.prevent="onItemContextMenu($event, 'folder', folder, index)"
                    class="
                      flex flex-col items-center
                      text-center
                      min-w-[70px] p-0.5
                      relative
                      group
                    "
                    :class="[
                      'flex flex-col items-center text-center w-[70px] pt-1 px-1 pb-0 relative group border rounded-xl transition-all duration-200',

                      isSelectedFolder(folder)
                        ? 'bg-[var(--hover-bg)] shadow-[0_0_5px_2px_rgba(10,119,243,0.5)]'

                        : draggedFolder === folder.id
                          ? `border-transparent bg-[var(--hover-bg)]
                            after:absolute
                            after:-inset-0
                            after:rounded-2xl
                            after:border-2
                            after:border-dashed
                            after:border-[var(--color-primary)]
                            after:content-['']`

                          : 'border-transparent hover:bg-[var(--hover-bg)] hover:border-[var(--hover-border)]'
                    ]"
                  >
                    <img
                      src="/icon/icon-folder.svg"
                      alt="folder"
                      draggable="false"
                      class="h-8"
                    >

                    <div>
                      <input
                        v-if="editingFolderId === folder.id"
                        v-model="editedFolderName"
                        @keyup.enter="saveFolderName(folder)"
                        :data-folder-id="folder.id"
                        @blur="editingFolderId = null"
                        class="
                          bg-transparent
                          border-b border-[var(--color-primary)]
                          outline-none text-[10px] w-full"
                      />

                      <h3
                        v-else
                        class="font-medium text-[var(--text)] text-[10px] truncate text-left"
                      >
                        {{ folder.name }}
                      </h3>
                    </div>

                    <button
                      @click.stop="removeFolderFromGroup(folder.id)"
                      class="
                        absolute top-1 right-1
                        opacity-0 group-hover:opacity-100
                        transition-opacity
                        text-[10px] text-[var(--text)]
                        bg-[var(--hover-bg)]
                        rounded-full
                        w-4 h-4
                      "
                    >
                     <i class="fa-solid fa-xmark"></i>
                    </button>
                  </div>
                </div>

                <div class="flex items-center justify-center mt-2 py-1 px-2">
                  <h3
                    class="
                      relative
                      group
                      font-light
                      text-center w-full
                      text-xs
                      text-[var(--text-terceary)]
                    "
                  >
                    {{ group.name }}
                  </h3>
                </div>
              </div>
            </div>

            <!-- independent folders -->
            <div
              v-for="folder, index in folderResults.data.filter(
                f => !folderGroups.some(g => g.folderIds.includes(f.id))
              )"
              :key="folder.id"

              class="
                mb-0
                w-full
                h-10
              "

              @dragover.prevent
              @dragenter="onDragEnter(folder.id)"
              @dragleave="onDragLeave($event, folder.id)"
              @drop.stop="onDrop(folder, $event)"
              data-selectable

              :draggable="true"
              @dragstart="onDragStart('folder', folder, $event)"
              @drag="onDragMove($event)"
              @dragend="onDragEndCleanup()"
              @click="selectItem($event, 'folder', folder, index)"
              @keydown.enter="selectItem($event, 'folder', folder, index)"
              @dblclick="router.push(`/app/folders/${folder.id}`);"
              @contextmenu.stop.prevent="onItemContextMenu($event, 'folder', folder, index)
              "
            >
              <div
                :class="[
                  'relative group flex items-center justify-between w-full min-w-0 rounded-2xl cursor-pointer transition-all duration-200',

                isSelectedFolder(folder)
                  ? 'border border-[var(--color-primary)] bg-[var(--hover-bg)] shadow-[0_0_5px_2px_rgba(10,119,243,0.5)]'

                  : draggedFolder === folder.id
                    ? 'border border-[var(--color-primary)] bg-[var(--hover-bg)] after:absolute after:-inset-2 after:rounded-3xl after:border-2 after:border-dashed after:border-[var(--color-primary)] after:content-[\'\']'

                    : 'border border-[var(--border)] bg-[var(--bg-secondary)] hover:bg-[var(--hover-bg)] hover:border-[var(--hover-border)]'
                ]"
              >
                <div
                  :to="`/app/folders/${folder.id}`"
                  class="flex-1 min-w-0"
                >
                  <div class="flex items center justify-between p-1">
                    <div
                      class="
                        flex items-center
                        space-x-2
                        min-w-0 w-full overflow-hidden
                      "
                    >
                      <img src="/icon/icon-folder.svg" alt="folder" draggable="false" class="h-8"/>

                      <!-- title and date -->
                      <div class="flex-1 min-w-0">
                        <div>
                          <input
                            v-if="editingFolderId === folder.id"
                            v-model="editedFolderName"
                            @keyup.enter="saveFolderName(folder)"
                            :data-folder-id="folder.id"
                            @blur="editingFolderId = null"
                            class="
                              bg-transparent
                              border-b border-[var(--color-primary)]
                              outline-none text-xs sm:text-sm w-full"
                          />

                          <h3
                            v-else
                            class="font-semibold text-xs sm:text-sm truncate text-left"
                          >
                            {{ folder.name }}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  class="
                    flex items-center justify-center
                    border-l border-[var(--border)]
                    w-6 py-2

                    group-hover:border-[var(--color-primary)]
                    transition-colors duration-300
                  "
                >
                  <Dropdown
                    :classes="[
                      'bg-[var(--bg-modal-2)]',
                      'backdrop-blur-md',
                      'border border-[var(--border)]',
                      'rounded-2xl','shadow-md',
                      'absolute','right-0', 'z-20',
                      dropdownPosition,
                      'w-48',
                      'sm:-right-[160px]'
                    ]"
                  >
                    <template #trigger="{ toggle, close }">
                      <button
                        @click="toggleDropdown(toggle, close, $event)"
                        class="
                          text-[var(--text-terceary)]
                          w-6 h-auto

                          hover:text-[var(--text)]
                          transition-colors duration-300
                        "
                      >
                        <i class="fas fa-ellipsis-v"></i>
                      </button>
                    </template>

                    <template #content="{ close }">
                      <div class="flex flex-col font-regular text-sm text-[#868686]">

                        <div class="border-b border-[var(--border)] p-1 space-y-1">
                          <!--share folder link-->
                          <button
                            type="button"
                            @click="() => { store.commit('files/setActiveShareFolder', folder); close(); }"
                            class="flex items-center justify-start w-full
                              rounded-xl px-3 py-1 border border-transparent

                              hover:bg-[var(--hover-bg)]
                              hover:border-[var(--color-primary)]
                              transition-colors duration-300"
                          >
                            <img src="/icon/icon-link.svg" alt="link" class="h-6 mr-4 -rotate-45 grayscale"/>
                            <span>Share link</span>
                          </button>

                          <!--rename folder-->
                          <button
                            type="button"
                            @click="() => { startEditingFolder(folder); close(); }"
                            class="flex items-center justify-start w-full
                              rounded-xl px-3 py-1 border border-transparent

                              hover:bg-[var(--hover-bg)]
                              hover:border-[var(--color-primary)]
                              transition-colors duration-300"
                          >
                            <img src="/icon/icon-edit.svg" alt="edit" class="h-6 mr-4 grayscale"/>
                            <span>Rename</span>
                          </button>
                        </div>
                        <div class="border-b border-[var(--border)] p-1 space-y-1">
                          <!--move to folder-->
                          <button
                            type="button"
                            @click="selectItem($event, 'folder', folder, index); moveToFolderModal = true;"
                            class="
                              flex items-center justify-start w-full
                              rounded-xl px-3 py-1 border border-transparent

                              hover:bg-[var(--hover-bg)]
                              hover:border-[var(--color-primary)]
                              transition-colors duration-300
                            "
                          >
                            <img src="/icon/icon_move.svg" alt="move" class="h-6 mr-4 grayscale"/>
                            <span>Move to folder</span>
                          </button>
                          <button
                            type="button"
                            @click="selectItem($event, 'folder', folder, index); moveToGroupModal = true; close();"
                            class="
                              flex items-center justify-start w-full
                              rounded-xl px-3 py-1 border border-transparent

                              hover:bg-[var(--hover-bg)]
                              hover:border-[var(--color-primary)]
                              transition-colors duration-300
                            "
                          >
                            <img src="/icon/icon-isle.svg" alt="group" class="h-6 mr-4 grayscale"/>
                            <span>Move to group</span>
                          </button>
                        </div>
                        <div class="p-1">
                          <!-- delete folder -->
                          <button
                            @click="selectItem($event, 'folder', folder, index); moveToTrash();"
                            class="
                              flex items-center justify-start w-full
                              rounded-xl px-3 py-1 border border-transparent
                              grayscale text-[var(--delete-color)] opacity-60

                              hover:bg-[var(--delete-bg)]
                              hover:text-[var(--delete-color)]
                              hover:border-[var(--delete-color)]
                              hover:grayscale-0 hover:opacity-100
                              transition-colors duration-300
                            "
                          >
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-4">
                                <mask id="mask0_1676_2" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                                <rect width="24" height="24" fill="#FFC506"/>
                                </mask>
                                <g mask="url(#mask0_1676_2)">
                                <path d="M12 2C14.4189 2 16.4361 3.71782 16.8994 6H22V8H20V17C20 19.7614 17.7614 22 15 22H9C6.23858 22 4 19.7614 4 17V8H2V6H7.10059C7.5639
                                  3.71782 9.58108 2 12 2ZM6 17C6 18.6569 7.34315 20 9 20H15C16.6569 20 18 18.6569 18 17V8H6V17ZM11 18H9V10H11V18ZM15 18H13V10H15V18ZM12
                                  4C10.6941 4 9.58594 4.83532 9.17383 6H14.8262C14.4141 4.83532 13.3059 4 12 4Z" fill="var(--delete-color)"/>
                                </g>
                              </svg>
                            <span>Send to the Void</span>
                          </button>
                        </div>
                      </div>
                    </template>
                  </Dropdown>
                </div>
              </div>
            </div>
            <div class="clear-both"></div>
          </div>
        </div>
      </Transition>
    </div>

    <!-- files -->
    <div
      v-if="fileResults.data.length"
      :class="[
        folderResults.data.length && 'border-t border-[var(--border)]',
        'w-full py-6 px-2 pt-4 sm:mt-0 sm:py-4 sm:px-10'
      ]"
    >
      <div class="flex items-center justify-between mb-4 sm:mb-4">
        <h3
          class="
            flex items-center
            font-regular text-left text-sm text-[var(--text-terceary)] truncate
            mb-1 gap-2 mx-2

            sm:text-lg sm:mb-0 sm:font-semibold
          "
        >
          <span>Your Files</span>
          <button
            type="button"
            @click="showFiles = !showFiles"
            class="
              text-xs rounded-xl
              border border-transparent
              p-1 mt-0.5

              hover:text-[var(--color-primary)]
              hover:border-[var(--color-primary)]
              transition-all duration-300"
            :class="showFiles ? 'text-[var(--color-primary)]' : 'grayscale'"
          >
            <img
              :src="showFiles ? '/icon/icon-preview.svg' : '/icon/icon-close-eye.svg'"
              alt="eye icon"
              class="h-5"/>
          </button>
        </h3>
        <!-- order by -->
        <button
          v-show="showFiles"
          @click="sortOrder = sortOrder === 'desc' ? 'asc' : 'desc'; getFiles()"
          class="
            flex items-center justify-center
            px-2 py-0.5
            text-xs text-[var(--text-terceary)]
            rounded-full border border-[var(--border)]
            hover:bg-[var(--hover-bg)]
            hover:border-[var(--color-primary)]
            transition-all duration-300
          "
        >Order:
          {{ sortOrder === 'desc' ? 'Newest' : 'Oldest' }}
        </button>
      </div>
      <!-- files grid -->
      <Transition name="slide">
        <div
          v-show="showFiles"
          @dragover.prevent
          @drop.prevent.stop="onDropToRoot"
          class="
            grid grid-cols-1 gap-2
            text-[var(--text)]
            my-4  mx-0

            sm:gap-4 sm:mx-2 sm:my-2
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            xl:grid-cols-5
            2xl:grid-cols-7
            3xl:grid-cols-9
          "
        >
          <div
            v-for="file, index in fileResults.data"
            :key="file.id"
            data-selectable

            :draggable="true"
            @dragstart="onDragStart('file', file, $event)"
            @drag="onDragMove($event)"
            @dragend="onDragEndCleanup()"
            @click="selectItem($event, 'file', file, index)"
            @keydown.enter="selectItem($event, 'file', file, index)"
            @dblclick="openPreview(file, $event)"
            @contextmenu.stop.prevent="onItemContextMenu($event, 'file', file, index)"

            class="
              group
              flex items-center justify-between
              w-full
              bg-[var(--bg-secondary)]
              border border-[var(--border)]
              rounded-2xl min-w-0
              cursor-move

              hover:bg-[var(--hover-bg)]
              hover:border-[var(--hover-border)]
              transition-colors duration-300
            "
            :class="[
              'group flex items-center justify-between w-full rounded-2xl border cursor-pointer',
              isSelectedFile(file) ?
                'border-[var(--color-primary)] bg-[var(--hover-bg)] shadow-[0_0_5px_2px_rgba(10,119,243,0.3)]' :
                'border-[var(--border)]'
            ]"
          >
            <div class="flex w-full h-auto items-center justify-between relative">
              <div class="flex-1 min-w-0">
                <div class="flex items center justify-between p-1">
                  <div class="flex items-center space-x-2 min-w-0 w-full overflow-hidden">
                    <!-- icons -->
                    <img v-if="file.contentType === 'application/pdf'" src="/icon/icon-pdf.svg" alt="pdf" class="h-10 w-10" />
                    <img v-else-if="file.contentType === 'application/msword' || file.contentType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'" src="/icon/icon-doc.svg" alt="doc" class="h-10 w-10" />
                    <img v-else-if="file.contentType === 'application/vnd.ms-excel' || file.contentType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'" src="/icon/icon-excel.svg" alt="excel" class="h-10 w-10" />
                    <img v-else-if="file.contentType === 'application/vnd.ms-powerpoint' || file.contentType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation'" src="/icon/icon-ppt.svg" alt="ppt" class="h-10 w-10" />
                    <img v-else-if="/image\/(png|webp|gif|avif)/.test(file.contentType)" src="/icon/icon-png.svg" alt="png" class="h-10 w-10" />
                    <img v-else-if="file.contentType === 'image/svg+xml'" src="/icon/icon-svg.svg" alt="svg" class="h-10 w-10" />
                    <img v-else-if="/image\/(jpeg|jpg|bmp|tiff|heic|heif|x-icon|vnd\.microsoft\.icon)/.test(file.contentType)" src="/icon/icon-img.svg" alt="img" class="h-10 w-10" />
                    <img v-else-if="/^video\//.test(file.contentType)" src="/icon/icon-video.svg" alt="video" class="h-10 w-10" />
                    <img v-else-if="/^audio\//.test(file.contentType)" src="/icon/icon-audio.svg" alt="audio" class="h-10 w-10" />
                    <img v-else-if="
                        file.name?.toLowerCase().endsWith('.zip') ||
                        file.name?.toLowerCase().endsWith('.rar') ||
                        file.name?.toLowerCase().endsWith('.7z') ||
                        file.name?.toLowerCase().endsWith('.tar') ||
                        file.name?.toLowerCase().endsWith('.gz') ||
                        file.name?.toLowerCase().endsWith('.bz2')
                      "
                      src="/icon/icon-compress.svg"
                      alt="compressed file icon"
                      class="h-10 w-10"
                    />
                    <img v-else src="/icon/icon-file.svg" alt="file" class="h-10 w-10" />
                    <!-- title and date -->
                    <div class="flex-1 min-w-0">
                      <div>
                        <input
                          v-if="editingFileId === file.id"
                          v-model="editedFileName"
                          :data-file-id="file.id"
                          @keyup.enter="saveFileName(file)"
                          @blur="editingFileId = null"
                          class="
                            bg-transparent
                            border-b border-[var(--color-primary)]
                            outline-none text-xs sm:text-sm w-full"
                        />

                        <h3
                          v-else
                          class="font-semibold text-[var(--text)] text-xs sm:text-sm truncate text-left"
                        >
                          {{ file.name }}
                        </h3>
                      </div>
                      <p class="text-[0.7rem] text-[var(--text-terceary)] font-light">
                        <span class="hidden md:inline xl:hidden">{{ moment(file.created * 1000).format('DD/MM/YY') }}</span>
                        <span class="md:hidden xl:inline">{{ moment(file.created * 1000).format('DD/MM/YY HH:mm') }}</span>
                        {{ formatFileSize(file.size) }}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <!-- options -->
              <div
                class="
                  flex items-center justify-center
                  border-l border-[var(--border)]
                  w-6 h-full py-1

                  group-hover:border-[var(--color-primary)]
                  transition-colors duration-300
                "
              >
                <Dropdown
                  :classes="[
                    'bg-[var(--bg-modal-2)]',
                    'backdrop-blur-md',
                    'border border-[var(--border)]',
                    'rounded-2xl','shadow-md',
                    'absolute','right-2', 'z-20',
                    dropdownPosition,
                    'w-48',
                    'sm:-right-[150px]'
                  ]"
                >
                  <template #trigger="{ toggle, close }">
                    <button
                      @click="toggleDropdown(toggle, close, $event)"
                      class="
                        text-[var(--text-terceary)]
                        w-6 h-10

                        hover:text-[var(--text)]
                        transition-colors duration-300
                      "
                    >
                      <i class="fas fa-ellipsis-v"></i>
                    </button>
                  </template>

                  <template #content="{ close }">
                    <div class="flex flex-col font-regular text-sm text-[#868686]">
                      <!--actions info-->
                      <div class="border-b border-[var(--border)] p-1 space-y-1">
                        <!-- info file -->
                        <button
                          @click="store.commit('files/setActiveInfoFile', file)"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent

                            hover:bg-[var(--hover-bg)]
                            hover:border-[var(--color-primary)]
                            transition-colors duration-300
                          "
                        >
                          <img src="/icon/icon_details.svg" alt="download" class="h-6 mr-4 grayscale"
                          />
                          <span>info</span>
                        </button>
                        <!-- rename -->
                        <button
                          type="button"
                          @click="() => { startEditingFile(file), close(); }"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent

                            hover:bg-[var(--hover-bg)]
                            hover:border-[var(--color-primary)]
                            transition-colors duration-300"
                        >
                          <img src="/icon/icon-edit.svg" alt="edit" class="h-6 mr-4 grayscale"/>
                          <span>Rename</span>
                        </button>
                        <!-- edit text file -->
                        <!-- <button
                          v-if="isEditableFile(file)"
                          type="button"
                          @click="() => { router.push(`/app/editor/${file.id}`); close(); }"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent

                            hover:bg-[var(--hover-bg)]
                            hover:border-[var(--color-primary)]
                            transition-colors duration-300"
                        >
                          <img src="/icon/icon-edit.svg" alt="edit" class="h-6 mr-4 grayscale"/>
                          <span>Edit</span>
                        </button>  -->
                      </div>

                      <!--actions file-->
                      <div class="border-b border-[var(--border)] p-1 space-y-1">
                        <!-- preview file -->
                        <button
                          @click="previewFile = file"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent

                            hover:bg-[var(--hover-bg)]
                            hover:border-[var(--color-primary)]
                            transition-colors duration-300
                          "
                        >
                          <img src="/icon/icon-preview.svg" alt="preview" class="h-6 mr-4 grayscale"/>
                          <span>Preview</span>
                        </button>
                        <!-- download -->
                        <button
                          @click="downloadFile(file)"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent
                            grayscale

                            hover:bg-[var(--hover-bg)]
                            hover:text-[var(--color-primary)]
                            hover:border-[var(--color-primary)]
                            hover:grayscale-0
                            transition-colors duration-300
                          "
                        >
                          <img src="/icon/icon_download_2.svg" alt="download" class="w-6 mr-4"
                          />
                          <span>Download</span>
                        </button>
                      </div>

                      <!--actions move-->
                      <div class="border-b border-[var(--border)] p-1 space-y-1">
                        <!--move to folder-->
                        <button
                          type="button"
                          @click="selectItem($event, 'file', file, index); moveToFolderModal = true;"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent

                            hover:bg-[var(--hover-bg)]
                            hover:border-[var(--color-primary)]
                            transition-colors duration-300
                          "
                        >
                          <img src="/icon/icon_move.svg" alt="move" class="h-6 mr-4 grayscale"/>
                          <span>Move to folder</span>
                        </button>

                        <!--share link-->
                        <button
                          @click="store.commit('files/setActiveShareFile', file)"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent

                            hover:bg-[var(--hover-bg)]
                            hover:border-[var(--color-primary)]
                            transition-all duration-300
                          "
                        >
                          <img src="/icon/icon-link.svg" alt="link" class="h-6 mr-4 -rotate-45 grayscale"/>
                          Copy link
                        </button>
                      </div>

                      <!--actions dangerous-->
                      <div class="p-1">
                        <!-- move to trash -->
                        <button
                          @click="selectItem($event, 'file', file, index); moveToTrash();"
                          class="
                            flex items-center justify-start w-full
                            rounded-xl px-3 py-1 border border-transparent
                            grayscale text-[var(--delete-color)] opacity-60

                            hover:bg-[var(--delete-bg)]
                            hover:text-[var(--delete-color)]
                            hover:border-[var(--delete-color)]
                            hover:grayscale-0 hover:opacity-100
                            transition-colors duration-300
                          "
                        >
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-4">
                            <mask id="mask0_1676_2" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                            <rect width="24" height="24" fill="#FFC506"/>
                            </mask>
                            <g mask="url(#mask0_1676_2)">
                            <path d="M12 2C14.4189 2 16.4361 3.71782 16.8994 6H22V8H20V17C20 19.7614 17.7614 22 15 22H9C6.23858 22 4 19.7614 4 17V8H2V6H7.10059C7.5639
                              3.71782 9.58108 2 12 2ZM6 17C6 18.6569 7.34315 20 9 20H15C16.6569 20 18 18.6569 18 17V8H6V17ZM11 18H9V10H11V18ZM15 18H13V10H15V18ZM12
                              4C10.6941 4 9.58594 4.83532 9.17383 6H14.8262C14.4141 4.83532 13.3059 4 12 4Z" fill="var(--delete-color)"/>
                            </g>
                          </svg>
                          <span>Send to the Void</span>
                        </button>
                      </div>
                    </div>
                  </template>
                </Dropdown>
              </div>
            </div>
          </div>
        </div>
      </Transition>

      <div
        v-if="isLoadingMoreFiles"
        class="flex items-center justify-center py-6 text-[var(--color-primary)]"
      >
        <i class="fas fa-spinner fa-spin text-lg"></i>
      </div>
    </div>

    <Modal v-model="moveToFolderModal" size="xl" @click.stop>
      <template #header>
        <h3 class="">Move:
          <p class="font-normal text-sm mt-2 break-all w-[90%]" v-for="file in selectedFiles" :key="file.id">
            {{ file.name }}
          </p>
          <p class="font-normal text-sm mt-2" v-for="folder in selectedFolders" :key="folder.id">
            {{ folder.name }}
          </p>
        </h3>
      </template>

      <template #content>
        <form @submit.prevent="moveToFolder" id="move-to-folder-form" class="my-2">
          <div class="grid grid-cols-2 md:grid-cols-3 gap-2">
            <button
              v-for="folder in folderResults.data"
              :key="folder.id"
              v-show="!selectedFolders.map((f: FolderI) => f.id == folder.id).includes(true)"
              type="button"
              @click="selectedFolder = folder.id"
              class="
                flex items-center justify-start
                px-2 py-0.5 gap-1.5
                rounded-xl
                border
                text-[var(--text-terceary)]
                hover:bg-[var(--hover-bg)]
                hover:border-[var(--color-primary)]
                hover:text-[var(--text)]
                transition
              "
              :class="selectedFolder === folder.id ? 'bg-[var(--hover-bg)] border-[var(--color-primary)] shadow-[0_0_3px_3px_rgba(10,119,243,0.3)]' : 'border-transparent'"
            >
              <img src="/icon/icon-folder.svg" alt="folder" class="h-6"/>
              <span class="text-sm text-left truncate w-full">
                {{ folder.name }}
              </span>
            </button>
          </div>
        </form>
      </template>

      <template #footer>
        <div class="flex w-full items-center justify-between mt-2">
          <!-- create a folder-->
          <button
            v-if="!hideBar"
            @click="createFolderModal = true"
            class="
              flex items-center
              bg-[var(--bg-secondary)]
              border border-[var(--border)]
              text-[var(--text-terceary)] text-sm font-medium
              pl-2 pr-2.5 py-0.5
              grayscale
              rounded-full

              hover:grayscale-0
              hover:text-[var(--text)]
              hover:bg-[var(--hover-bg)]
              hover:border-[var(--hover-border)]
              hover:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]

              focus:border-[var(--hover-border)]
              focus:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]
              focus:grayscale-0
              transition-all duration-300 ease-in-out
              cursor-pointer
            "
          >
            <img src="/icon/icon-new-folder.svg" alt="icon" class="h-5 mr-2" />
            New folder
          </button>
          <div class=" flex gap-2">
            <!-- cancel button -->
            <button
              type="button"
              @click="moveToFolderModal = false; selectedFolder = null;"
              class="
                text-[var(--text-secondary)] text-sm font-medium
                border border-[var(--border)] bg-[var(--bg-secondary)]
                rounded-full
                px-3 py-0.5

                hover:border-[var(--text)]
                hover:bg-[var(--bg)]
                hover:text-[var(--text)]
              ">
              Cancel
            </button>

            <!-- move button -->
            <button
              type="submit"
              form="move-to-folder-form"
              class="
                text-sm font-medium
                border
                rounded-full
                px-3.5 py-0.5
                transition
              "
              :class="selectedFolder === null
                ? 'opacity-40 text-[var(--text)] cursor-not-allowed bg-[var(--bg)] border-[var(--border)]'
                : 'hover:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)] text-white bg-[var(--color-primary)] border-[var(--color-primary)]'
              "
            >
              Move
            </button>
          </div>
        </div>
      </template>
    </Modal>

    <Modal v-model="moveToGroupModal" size="xl" @click.stop>
      <template #header>
        <h3 class="">
          Move to group
          <p class="font-normal text-sm mt-2 break-all w-[90%]" v-for="folder in selectedFolders" :key="folder.id">
            {{ folder.name }}
          </p>
        </h3>
      </template>

      <template #content>
        <form @submit.prevent="moveToGroup" id="move-to-group-form" class="my-2">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              v-for="group in folderGroups"
              :key="group.id"
              type="button"
              @click="selectedGroup = group.id"
              class="
                flex items-center justify-between
                px-2 py-1
                rounded-2xl
                text-left
                w-auto
                transition-all duration-200
                hover:border-[var(--color-primary)] hover:bg-[var(--hover-bg)]
              "
              :class="selectedGroup === group.id ? 'border border-[var(--color-primary)] bg-[var(--hover-bg)] shadow-[0_0_3px_3px_rgba(10,119,243,0.15)]' : 'border border-transparent'
              "
            >
              <div class="flex items-center  justify-between gap-3 w-full">
                <h4 class="flex gap-2 font-semibold text-[var(--text)] truncate">
                  <img src="/icon/icon-isle.svg" alt="group" class="h-6"/>
                  {{ group.name }}</h4>
                <p class="text-xs text-[var(--text-terceary)]">
                  {{ group.folderIds.length }} folder(s)
                </p>
              </div>
            </button>
          </div>
          <div v-if="!folderGroups.length" class="text-sm text-[var(--text-terceary)] mt-4">
            No groups found.
          </div>
        </form>
      </template>

      <template #footer>
        <div class="flex w-full items-center justify-end gap-2 mt-2">
          <button
            type="button"
            @click="moveToGroupModal = false; selectedGroup = null;"
            class="
              text-[var(--text-secondary)] text-sm font-medium
              border border-[var(--border)] bg-[var(--bg-secondary)]
              rounded-full px-3 py-0.5
              hover:border-[var(--text)] hover:bg-[var(--bg)] hover:text-[var(--text)]
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            form="move-to-group-form"
            class="
              text-sm font-medium
              border rounded-full px-3.5 py-0.5
              transition
            "
            :class="selectedGroup === null
              ? 'opacity-40 text-[var(--text)] cursor-not-allowed bg-[var(--bg)] border-[var(--border)]'
              : 'hover:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)] text-white bg-[var(--color-primary)] border-[var(--color-primary)]'
            "
          >
            Move
          </button>
        </div>
      </template>
    </Modal>

    <Modal v-model="createFolderModal" size="xs" @click.stop>
      <template #header>
        <h3 class="">
        New folder
        </h3>
      </template>
      <template #content>
        <div class="my-4">
          <form @submit.prevent="createFolder" id="create-folder-form">
            <label for="folder-name"></label>
            <img
              src="/icon/icon-folder.svg"
              alt="icon"
              class="h-5 mt-[1px] absolute left-6 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              v-model="folderName"
              type="text"
              placeholder="Folder name"
              id="folder-name"
              class="
                w-full border
                border-[var(--border)] bg-[var(--bg)]
                text-sm text-[var(--text)]
                my-2 pl-8 py-1
                rounded-full

                placeholder:text-[var(--text-terceary)]
                placeholder:font-light
                placeholder:text-sm

                hover:border-[var(--color-primary)]
                hover:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]

                focus:border-[var(--color-primary)]
                focus:shadow-[0_0_3px_3px_rgba(10,119,243,0.5)]
                focus:outline-none
                transition-all duration-300 ease-in-out
              "
              name="folder-name"
            />
          </form>
        </div>
      </template>
      <template #footer>
        <button
          type="button"
          @click="createFolderModal = false"
          class="
            text-[var(--text-secondary)] text-sm font-medium
            border border-[var(--border)] bg-[var(--bg)]
            rounded-full
            px-3 py-0.5

            hover:border-[var(--text)]
            hover:bg-[var(--hover-bg-gray)]
            hover:text-[var(--text)]
          "
        >
          Cancel
        </button>
        <button
          type="submit"
          form="create-folder-form"
          :disabled="!folderName || !folderName.trim()"
          class="
            text-[var(--text)] text-sm font-medium
            border
            rounded-full
            px-3 py-0.5
            transition
          "
          :class="!folderName || !folderName.trim()
            ? 'opacity-40 cursor-not-allowed bg-[var(--bg)] border-[var(--border)]'
            : 'hover:shadow-[0_0_3px_2px_rgba(10,119,243,0.5)] bg-[var(--color-primary)] border-[var(--color-primary)]'"
        >
          Create
        </button>
      </template>
    </Modal>

    <Teleport to="body">
      <div
        v-if="ghostVisible"
        class="fixed pointer-events-none z-[9999] translate-x-3 translate-y-3"
        :style="{ top: ghostY + 'px', left: ghostX + 'px' }"
      >
        <div
          class="
            flex items-center
            gap-1 px-2.5 py-1
            bg-[var(--hover-bg)]
            border border-[var(--color-primary)]
            rounded-full
            text-sm font-medium text-[var(--text)]
            shadow-[0_0_4px_3px_rgba(10,119,243,0.5)] whitespace-nowrap
          "
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4">
              <mask id="mask0_1361_8" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <rect width="24" height="24" fill="#0A77F3"/>
              </mask>
              <g mask="url(#mask0_1361_8)">
              <path d="M14.4541 2C16.0537 2.00007 17.5562 2.76591 18.4971 4.05957L20.0439 6.18555C20.6653 7.04006 21 8.06945 21 9.12598V17C21 19.7614 18.7614 22 16 22H8C5.23858 22 3 19.7614 3 17V7C3 4.23858 5.23858 2 8 2H14.4541ZM8 4C6.34315 4 5 5.34315 5 7V17C5 18.6569 6.34315 20 8 20H16C17.6569 20 19 18.6569 19 17V11H16C14.3431 11 13 9.65685 13 8V4H8ZM15 8C15 8.55228 15.4477 9 16 9H18.9951C18.9703 8.41045 18.7739 7.84004 18.4258 7.36133L16.8799 5.23535C16.4241 4.60872 15.7485 4.18846 15 4.0498V8Z" fill="#0A77F3"/>
              </g>
          </svg>
          Moving {{ totalSelected }} {{ totalSelected === 1 ? 'element' : 'elements' }}
        </div>
      </div>
    </Teleport>

    <ContextMenu
      v-model="contextMenuVisible"
      :x="contextMenuX"
      :y="contextMenuY"
      :selected-files="selectedFiles"
      :selected-folders="selectedFolders"
      :show-move-to-group="true"
      @action="handleMenuAction"
    />
  </div>
</template>

<script setup lang="ts">
import {
  defineAsyncComponent,
  onUnmounted,
  onMounted,
  computed,
  nextTick,
  watch,
  ref,
} from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useStore } from 'vuex';
import moment from 'moment';

import { FolderI, FoldersResultI } from '@/store/folders/state';
import { FileI, FilesResultI } from '@/store/files/state';

const Dropdown = defineAsyncComponent(() => import('@/components/global/dropdown.vue'));
const Modal = defineAsyncComponent(() => import('@/components/global/modal.vue'));
const ContextMenu = defineAsyncComponent(() => import('@/components/app/context-menu.vue'));

const router = useRouter();
const store = useStore();
const route = useRoute();

const imageDimensions = ref<{ width: number; height: number } | null>(null);
const dragLeaveTimeout = ref<ReturnType<typeof setTimeout> | null>(null);
const isDraggingOverRoot = ref(false);
const draggedFolder = ref<number | string | null>(null);
const selectedFolder = ref<number | string | null>(null);
const editingFileId = ref<number | string | null>(null);
const draggedItem = ref<FileI | FolderI | null>(null);
const activeDropdown = ref<(() => void) | null>(null);
const lastSelectedIndex = ref<number | null>(null);
const lastSelectedType = ref<'file' | 'folder' | null>(null);
const editingFolderId = ref<number | null>(null);
const sortOrder = ref<'desc' | 'asc'>('desc');
const dropdownPosition = ref('top-8 right-8');
const createFolderModal = ref(false);
const moveToFolderModal = ref(false);
const moveToGroupModal = ref(false);
const selectedGroup = ref<number | null>(null);
const folderName = ref('');
const loading = ref(false);
const ghostVisible = ref(false);
const ghostX = ref(0);
const ghostY = ref(0);
const shareUrl = ref('');
const copied = ref(false);
const createShareModal = ref(false);
const duration = ref(0);
const showFolders = ref(true);
const showFiles = ref(true);
const editedFileName = ref('');
const editedFolderName = ref('');
const draggedGroup = ref<number | null>(null);
const groupDivs = ref<HTMLElement[]>([]);
const resizeObservers = new Map<HTMLElement, ResizeObserver>();

const contextMenuVisible = ref(false);
const contextMenuX = ref(0);
const contextMenuY = ref(0);

const fileResults = computed<FilesResultI>(() => store.state.files.result);
const folderId = computed<number | null>(() => (route.params.id ? Number(route.params.id as string) : null));
const selectedFiles = computed<FileI[]>(() => store.state.files.selectedFiles);
const folderResults = computed<FoldersResultI>(() => store.state.folders.result);
const selectedFolders = computed<FolderI[]>(() => store.state.folders.selectedFolders);
const totalSelected = computed(() => selectedFiles.value.length + selectedFolders.value.length);
const hasMoreFiles = computed(() => (
  fileResults.value.totalPages > 0
  && fileResults.value.page < fileResults.value.totalPages
));

const appScrollContainer = ref<HTMLElement | null>(null);
const isLoadingMoreFiles = ref(false);
let scrollRafId: number | null = null;

const onGroupDragEnter = (groupId: string) => {
  draggedGroup.value = groupId;
};

const onGroupDragLeave = (event: DragEvent, groupId: string) => {
  const related = event.relatedTarget as HTMLElement | null;
  const current = event.currentTarget as HTMLElement;

  if (!related || !current.contains(related)) {
    if (draggedGroup.value === groupId) {
      draggedGroup.value = null;
    }
  }
};

const previewFile = computed({
  get: () => store.state.files.activePreviewFile,
  set: (val) => {
    store.commit('files/setActivePreviewFile', val);
    if (val) {
      store.commit('files/setPreviewFilesList', fileResults.value.data);
    }
  },
});

function getAppScrollContainer(): HTMLElement | null {
  if (appScrollContainer.value) return appScrollContainer.value;

  appScrollContainer.value = document.querySelector(
    '[data-scroll-container="app-content"]',
  ) as HTMLElement | null;

  return appScrollContainer.value;
}

const dropTargetLabel = computed(() => {
  if (draggedFolder.value) {
    const folder = folderResults.value.data.find(
      (f: FolderI) => f.id === draggedFolder.value,
    );

    return folder?.name || 'folder';
  }

  return 'Cloud Drive';
});

const folderGroups = ref(
  JSON.parse(
    localStorage.getItem('folderGroups') || `[
      {
        "id": 1,
        "name": "Group 1",
        "folderIds": []
      }
    ]`,
  ),
);
const groupSizes = ref(
  JSON.parse(
    localStorage.getItem('folderGroupSizes') || '{}',
  ),
);

const isSelectedFolder = (item: FolderI) => selectedFolders.value.some((f: FolderI) => f.id === item.id);
const isSelectedFile = (item: FileI) => selectedFiles.value.some((f: FileI) => f.id === item.id);

async function moveToFolder() {
  if (selectedFolder.value === null) {
    return;
  }

  try {
    loading.value = true;
    const payloadFiles: FileI[] = selectedFiles.value.map((file: FileI) => ({
      ...file,
      folderId: selectedFolder.value,
    }));

    if (payloadFiles.length > 0) {
      await store.dispatch('files/moveFilesToFolder', payloadFiles);
      await store.dispatch('files/filter', {
        query: '',
        page: 1,
        orderBy: 'created',
        order: 'desc',
        folderId: '',
      });
    }

    const payloadFolders: FolderI[] = selectedFolders.value.map((folder: FolderI) => ({
      ...folder,
      folderId: selectedFolder.value,
    }));

    if (payloadFolders.length > 0) {
      await store.dispatch('folders/moveFoldersToFolder', payloadFolders);
      await store.dispatch('folders/filter', {
        query: '',
        page: 1,
        folderId: '',
      });
    }

    moveToFolderModal.value = false;
    selectedFolder.value = null;
  } catch (error: unknown) {
    console.error(error);
    const errorResponse = error as { response?: { data?: { error?: string } } };
    const msg = errorResponse?.response?.data?.error || 'Error al mover los archivos';
    store.commit('notifications/addNotification', {
      type: 'error',
      message: msg,
    });
  } finally {
    loading.value = false;
  }
}

function formatFileSize(bytes: number): string {
  if (!bytes || bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / (k ** i)).toFixed(2))} ${sizes[i]}`;
}

function formatTime(seconds: number): string {
  if (!seconds || !Number.isFinite(seconds)) return '00:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function isEditableFile(file: FileI): boolean {
  const editableExtensions = ['.txt', '.csv', '.md'];
  const fileName = file.name?.toLowerCase() || '';
  return editableExtensions.some((ext) => fileName.endsWith(ext));
}

function clearSelection() {
  store.commit('files/setSelectedFiles', []);
  store.commit('folders/setSelectedFolders', []);
  lastSelectedIndex.value = null;
  lastSelectedType.value = null;
}

const openPreview = (file: FileI, event: MouseEvent) => {
  const card = (event.currentTarget as HTMLElement).closest('[data-selectable]') as HTMLElement || event.currentTarget as HTMLElement;
  const icon = card.querySelector('img');

  if (icon) {
    (icon as HTMLElement).style.viewTransitionName = 'preview-content';
  } else {
    card.style.viewTransitionName = 'preview-content';
  }

  if (!(document as any).startViewTransition) {
    previewFile.value = file;
    return;
  }

  const transition = (document as any).startViewTransition(() => {
    previewFile.value = file;
  });

  transition.finished.finally(() => {
    if (icon) (icon as HTMLElement).style.viewTransitionName = '';
    card.style.viewTransitionName = '';
  });
};

function handleContainerClick(event: MouseEvent | KeyboardEvent) {
  const target = event.target as HTMLElement;
  if (target.closest('[data-selectable]')) return;
  if (moveToFolderModal.value) return;
  clearSelection();
}

function closeContextMenu() {
  contextMenuVisible.value = false;
}

function handleContextMenu(event: MouseEvent) {
  event.preventDefault();

  if (activeDropdown.value) {
    activeDropdown.value();
    activeDropdown.value = null;
  }

  const target = event.target as HTMLElement;
  if (!target.closest('[data-selectable]')) {
    clearSelection();
  }

  contextMenuX.value = event.clientX;
  contextMenuY.value = event.clientY;
  contextMenuVisible.value = true;
}

function selectItem(event: MouseEvent | KeyboardEvent, type: 'file' | 'folder', item: FileI | FolderI, index: number) {
  const isShift = event.shiftKey;
  const isCtrl = event.ctrlKey || (event as any).metaKey;

  if (isShift && lastSelectedIndex.value !== null && lastSelectedType.value !== null) {
    const visibleFolders = folderResults.value.data.filter(
      (f) => !folderGroups.value.some(
        (g) => g.folderIds.includes(f.id as number),
      ),
    );
    const allFiles = fileResults.value.data;
    const allItems = [...visibleFolders, ...allFiles];

    let startIdx = lastSelectedType.value === 'folder'
      ? lastSelectedIndex.value
      : visibleFolders.length + lastSelectedIndex.value;

    let endIdx = type === 'folder'
      ? index
      : visibleFolders.length + index;

    if (startIdx > endIdx) {
      [startIdx, endIdx] = [endIdx, startIdx];
    }

    const rangeItems = allItems.slice(startIdx, endIdx + 1);
    const rangeFiles = rangeItems.filter((i) => 'contentType' in i) as FileI[];
    const rangeFolders = rangeItems.filter((i) => !('contentType' in i)) as FolderI[];

    store.commit('files/setSelectedFiles', rangeFiles);
    store.commit('folders/setSelectedFolders', rangeFolders);
    return;
  }

  if (isCtrl) {
    if (type === 'file') {
      const exists = selectedFiles.value.find((f: FileI) => f.id === item.id);
      if (exists) {
        store.commit('files/setSelectedFiles', selectedFiles.value.filter((f: FileI) => f.id !== item.id));
      } else {
        store.commit('files/setSelectedFiles', [...selectedFiles.value, item as FileI]);
      }
    } else {
      const exists = selectedFolders.value.find((f: FolderI) => f.id === item.id);
      if (exists) {
        store.commit('folders/setSelectedFolders', selectedFolders.value.filter((f: FolderI) => f.id !== item.id));
      } else {
        store.commit('folders/setSelectedFolders', [...selectedFolders.value, item as FolderI]);
      }
    }

    lastSelectedIndex.value = index;
    lastSelectedType.value = type;
    return;
  }

  // LIMPIAR AMBAS SELECCIONES
  store.commit('files/setSelectedFiles', []);
  store.commit('folders/setSelectedFolders', []);

  if (type === 'file') {
    store.commit('files/setSelectedFiles', [item as FileI]);
  } else {
    store.commit('folders/setSelectedFolders', [item as FolderI]);
  }

  lastSelectedIndex.value = index;
  lastSelectedType.value = type;
}

function onItemContextMenu(event: MouseEvent, type: 'file' | 'folder', item: FileI | FolderI, index: number) {
  if (activeDropdown.value) {
    activeDropdown.value();
    activeDropdown.value = null;
  }

  if (type === 'file' && !isSelectedFile(item as FileI)) {
    selectItem(event as any, 'file', item, index);
  } else if (type === 'folder' && !isSelectedFolder(item as FolderI)) {
    selectItem(event as any, 'folder', item, index);
  }

  nextTick(() => {
    contextMenuX.value = event.clientX;
    contextMenuY.value = event.clientY;
    contextMenuVisible.value = true;
  });
}

const toggleDropdown = async (
  toggle: () => void,
  close: () => void,
  event?: MouseEvent,
) => {
  closeContextMenu();
  if (event) event.stopPropagation();

  if (activeDropdown.value && activeDropdown.value !== close) {
    activeDropdown.value();
  }

  activeDropdown.value = close;
  toggle();

  await nextTick();
  const middle = window.innerHeight / 2;
  const y = event?.clientY || 0;
  dropdownPosition.value = y > middle ? 'bottom-8' : 'top-8';
};

const tryCopy = async () => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(shareUrl.value);
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl.value;
      textArea.style.cssText = 'position:fixed;opacity:0;';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    copied.value = true;
    setTimeout(() => { copied.value = false; }, 2000);
  } catch (error) {
    console.error('Error al copiar:', error);
  }
};

const copyLink = async (file: FileI) => {
  try {
    const url = await store.dispatch('files/getDownloadUrl', file);
    shareUrl.value = url;
    createShareModal.value = true;
    tryCopy();
  } catch (error) {
    console.error('Error:', error);
  }
};

function onDragStart(type: string, item: FileI | FolderI, event: DragEvent) {
  if (type === 'file' && !isSelectedFile(item as FileI)) {
    store.commit('files/setSelectedFiles', [item]);
    store.commit('folders/setSelectedFolders', []);
  } else if (type !== 'file' && !isSelectedFolder(item as FolderI)) {
    store.commit('folders/setSelectedFolders', [item]);
    store.commit('files/setSelectedFiles', []);
  }

  draggedItem.value = item;

  const blank = document.createElement('div');
  blank.style.cssText = 'position:fixed;top:-9999px;opacity:0;';
  document.body.appendChild(blank);
  event.dataTransfer?.setDragImage(blank, 0, 0);
  setTimeout(() => document.body.removeChild(blank), 0);

  ghostVisible.value = true;
  ghostX.value = event.clientX;
  ghostY.value = event.clientY;
}

function onDragMove(event: DragEvent) {
  if (!draggedItem.value || (event.clientX === 0 && event.clientY === 0)) return;
  ghostX.value = event.clientX;
  ghostY.value = event.clientY;
}

function onDragEndCleanup() {
  ghostVisible.value = false;
  draggedItem.value = null;
  draggedFolder.value = null;
}

function onDragEnter(targetFolderId: number | string) {
  if (dragLeaveTimeout.value) clearTimeout(dragLeaveTimeout.value);
  draggedFolder.value = targetFolderId;
}

function onDragLeave(event: DragEvent, targetId: number | string) {
  const related = event.relatedTarget as HTMLElement | null;
  const currentTarget = event.currentTarget as HTMLElement;

  if (related && currentTarget.contains(related)) return;

  draggedFolder.value = null;
}

async function getFolders() {
  await store.dispatch('folders/filter', {
    query: '',
    page: 1,
    folderId: '',
  });
}

async function fetchFiles(page: number) {
  await store.dispatch('files/filter', {
    query: '',
    page,
    orderBy: 'created',
    order: sortOrder.value,
    folderId: '',
  });
}

async function getFiles() {
  await fetchFiles(1);
}

async function loadMoreFiles() {
  if (!hasMoreFiles.value || isLoadingMoreFiles.value) return;

  isLoadingMoreFiles.value = true;

  try {
    await fetchFiles(fileResults.value.page + 1);
  } catch (error) {
    console.error('Error loading more files:', error);
  } finally {
    isLoadingMoreFiles.value = false;
  }
}

function handleFilesScroll() {
  if (scrollRafId !== null) return;

  scrollRafId = window.requestAnimationFrame(() => {
    scrollRafId = null;

    if (!showFiles.value || !hasMoreFiles.value || isLoadingMoreFiles.value) return;

    const container = getAppScrollContainer();
    if (!container) return;

    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight;

    if (distanceFromBottom <= 320) {
      loadMoreFiles();
    }
  });
}

async function moveToTrash() {
  if (selectedFiles.value.length > 0) {
    await store.dispatch('folders/moveFilesToTrash', selectedFiles.value);
  }
  if (selectedFolders.value.length > 0) {
    await store.dispatch('folders/moveFoldersToTrash', selectedFolders.value);
  }

  getFiles();
  getFolders();
}

async function uploadFilesFromDrop(files: FileList, targetFolderId: number | null) {
  const formData = new FormData();
  Array.from(files).forEach((f) => formData.append('file', f));
  await store.dispatch('files/upload', { formData, folderId: targetFolderId });
  getFiles();
  getFolders();
}

function onRootDragOver(event: DragEvent) {
  event.preventDefault();

  const hasFiles = event.dataTransfer?.types.includes('Files');

  if (!hasFiles) return;

  isDraggingOverRoot.value = true;
}

function onRootDragLeave(event: DragEvent) {
  const related = event.relatedTarget as HTMLElement | null;
  const currentTarget = event.currentTarget as HTMLElement;

  if (related && currentTarget.contains(related)) return;

  isDraggingOverRoot.value = false;
}

function removeFolderFromGroup(targetFolderId: number) {
  folderGroups.value = folderGroups.value.map((group) => ({
    ...group,
    folderIds: group.folderIds.filter(
      (id) => id !== targetFolderId,
    ),
  }));
}

function collapseGroup(targetGroupId: string | number) {
  folderGroups.value = folderGroups.value.filter(
    (group) => group.id !== targetGroupId,
  );

  if (groupSizes.value[targetGroupId]) {
    const nextSizes = { ...groupSizes.value };
    delete nextSizes[targetGroupId];
    groupSizes.value = nextSizes;
  }
}

async function onDropToRoot(event: DragEvent) {
  event.preventDefault();

  isDraggingOverRoot.value = false;

  const hasFiles = event.dataTransfer?.types.includes('Files');

  if (hasFiles && event.dataTransfer?.files?.length) {
    await uploadFilesFromDrop(event.dataTransfer.files, null);
    draggedFolder.value = null;
    return;
  }

  if (selectedFolders.value.length > 0) {
    selectedFolders.value.forEach((folder) => {
      removeFolderFromGroup(folder.id as number);
    });

    store.commit('folders/setSelectedFolders', []);
    draggedItem.value = null;
    draggedFolder.value = null;
    ghostVisible.value = false;
  } else if (draggedFolder.value) {
    removeFolderFromGroup(draggedFolder.value);
    draggedItem.value = null;
    draggedFolder.value = null;
    ghostVisible.value = false;
  }
}

async function onDrop(folder: FolderI, event: DragEvent) {
  event.preventDefault();
  event.stopPropagation();

  if (event.dataTransfer?.files?.length) {
    await uploadFilesFromDrop(event.dataTransfer.files, folder.id as number);
    draggedFolder.value = null;
    return;
  }

  if (selectedFiles.value.length === 0 && selectedFolders.value.length === 0) return;
  if (!draggedItem.value) return;

  const targetFolderId = folder.id as number;

  const filesPayload: FileI[] = selectedFiles.value.map((file: FileI) => ({
    ...file,
    folderId: targetFolderId,
  }));

  await store.dispatch('files/moveFilesToFolder', filesPayload);
  store.commit('files/setSelectedFiles', []);

  const foldersPayload: FolderI[] = selectedFolders.value
    .filter((f: FolderI) => f.id !== targetFolderId)
    .map((f: FolderI) => ({
      ...f,
      folderId: targetFolderId,
    }));

  await store.dispatch('folders/moveFoldersToFolder', foldersPayload);

  draggedItem.value = null;
  draggedFolder.value = null;
  ghostVisible.value = false;

  getFiles();
  getFolders();
}

function onDropToGroup(groupId: number, event: DragEvent) {
  event.preventDefault();
  event.stopPropagation();

  const group = folderGroups.value.find((g) => g.id === groupId);

  if (!group) return;

  selectedFolders.value.forEach((folder) => {
    const id = folder.id as number;

    if (!group.folderIds.includes(id)) {
      group.folderIds.push(id);
    }
  });

  draggedGroup.value = null;
}

function addFoldersToGroup(groupId: number) {
  const group = folderGroups.value.find((g) => g.id === groupId);
  if (!group) return;

  const foldersToMove = selectedFolders.value.length > 0
    ? selectedFolders.value
    : [];

  foldersToMove.forEach((folder) => {
    const id = folder.id as number;
    if (!group.folderIds.includes(id)) {
      group.folderIds.push(id);
    }
  });
}

function moveToGroup() {
  if (selectedGroup.value === null) {
    return;
  }

  addFoldersToGroup(selectedGroup.value);
  selectedGroup.value = null;
  moveToGroupModal.value = false;
}

async function downloadFile(file: FileI) {
  await store.dispatch('files/downloadFile', file);
}

async function downloadSelected() {
  // eslint-disable-next-line no-restricted-syntax
  for (const file of selectedFiles.value) {
    // eslint-disable-next-line no-await-in-loop
    await store.dispatch('files/downloadFile', file);
  }
}

// create new folder
async function createFolder() {
  // test folder name
  if (!folderName.value) {
    store.commit('notifications/addNotification', {
      message: 'Folder name is required',
      type: 'error',
    });
    return;
  }
  // strip folder name
  const strippedFolderName = folderName.value.trim();
  loading.value = true;
  try {
    await store.dispatch('folders/createFolder', {
      name: strippedFolderName,
      folderId: folderId.value,
    });

    createFolderModal.value = false;
    folderName.value = '';

    await getFolders();
  } catch (error: unknown) {
    console.error(error);
    const errorResponse = error as { response?: { data?: { error?: string } } };
    const msg = errorResponse?.response?.data?.error || 'Error al crear la carpeta';
    store.commit('notifications/addNotification', {
      message: msg,
      type: 'error',
    });
  } finally {
    loading.value = false;
  }
}

// rename file
async function startEditingFile(currentFile: FileI) {
  // eslint-disable-next-line no-param-reassign
  editingFileId.value = currentFile.id;

  // Mostrar nombre completo (incluye extensión)
  editedFileName.value = currentFile.name;

  await nextTick();

  const input = document.querySelector(
    `input[data-file-id="${currentFile.id}"]`,
  ) as HTMLInputElement | null;

  if (!input) return;

  input.focus();

  const lastDotIndex = currentFile.name.lastIndexOf('.');

  if (lastDotIndex > 0) {
    // Selecciona solo el nombre, deja visible la extensión
    input.setSelectionRange(0, lastDotIndex);
  } else {
    input.select();
  }
}
// save rename file
async function saveFileName(currentFile: FileI) {
  const finalName = editedFileName.value.trim();
  if (!finalName) return;

  try {
    await store.dispatch('files/changeFileName', {
      id: currentFile.id,
      name: finalName,
    });

    await store.dispatch('files/filter', {
      query: '',
      page: 1,
      orderBy: 'created',
      order: 'desc',
      folderId: '',
    });

    const updatedFile = fileResults.value.data.find(
      (f: FileI) => f.id === currentFile.id,
    );

    if (updatedFile) {
      store.commit('files/setSelectedFiles', [updatedFile]);
    }
  } catch (error) {
    console.error(error);
  } finally {
    editingFileId.value = null;
  }
}

// rename folder
async function startEditingFolder(folder: FolderI) {
  editingFolderId.value = folder.id;
  editedFolderName.value = folder.name;

  await nextTick();

  const input = document.querySelector(
    `input[data-folder-id="${folder.id}"]`,
  ) as HTMLInputElement | null;

  input?.focus();
  input?.select();
}

// save
async function saveFolderName(folder: FolderI) {
  const finalName = editedFolderName.value.trim();
  if (!finalName) return;

  try {
    await store.dispatch('folders/changeFolderName', {
      id: folder.id,
      name: finalName,
    });

    await store.dispatch('folders/filter', {
      query: '',
      page: 1,
      folderId: '',
    });

    await nextTick();

    const updatedFolder = folderResults.value.data.find(
      (f: FolderI) => f.id === folder.id,
    );

    if (updatedFolder) {
      store.commit('folders/setSelectedFolders', [updatedFolder]);
    }
  } catch (error) {
    console.error(error);
  } finally {
    editingFolderId.value = null;
  }
}

function formatContentType(contentType: string, name?: string): string {
  const map: Record<string, string> = {
    'application/pdf': 'PDF Document',
    'application/msword': 'Microsoft Word',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'Microsoft Word (OpenXML)',
    'application/vnd.ms-excel': 'Microsoft Excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'Microsoft Excel (OpenXML)',
    'application/vnd.ms-powerpoint': 'Microsoft PowerPoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'Microsoft PowerPoint (OpenXML)',
    'image/jpeg': 'JPEG Image',
    'image/jpg': 'JPG Image',
    'image/png': 'PNG Image',
    'image/gif': 'GIF Image',
    'image/webp': 'WebP Image',
    'image/svg+xml': 'SVG Image',
    'image/bmp': 'BMP Image',
    'image/tiff': 'TIFF Image',
    'image/heic': 'HEIC Image',
    'image/heif': 'HEIF Image',
    'video/mp4': 'MP4 Video',
    'video/webm': 'WebM Video',
    'video/ogg': 'OGG Video',
    'video/quicktime': 'QuickTime Video',
    'audio/mpeg': 'MP3 Audio',
    'audio/ogg': 'OGG Audio',
    'audio/wav': 'WAV Audio',
    'audio/flac': 'FLAC Audio',
    'audio/aac': 'AAC Audio',
    'text/plain': 'Plain Text',
    'text/html': 'HTML Document',
    'text/css': 'CSS File',
    'text/javascript': 'JavaScript File',
    'application/json': 'JSON File',
    'application/zip': 'ZIP Archive',
    'application/x-rar-compressed': 'RAR Archive',
    'application/x-7z-compressed': '7-Zip Archive',
  };

  if (map[contentType]) return map[contentType];

  const ext = name?.split('.').pop()?.toUpperCase();
  if (ext) return `${ext} File`;

  return contentType;
}

function handleMenuAction(action: string) {
  const [firstFile] = selectedFiles.value;
  const [firstFolder] = selectedFolders.value;

  switch (action) {
    case 'info':
      if (firstFile) store.commit('files/setActiveInfoFile', firstFile);
      break;
    case 'rename-file':
      if (firstFile) startEditingFile(firstFile);
      break;
    case 'rename-folder':
      if (firstFolder) startEditingFolder(firstFolder);
      break;
    case 'preview':
      if (firstFile) previewFile.value = firstFile;
      break;
    case 'download':
      if (firstFile) downloadFile(firstFile);
      break;
    case 'download-selected':
      downloadSelected();
      break;
    case 'move':
      moveToFolderModal.value = true;
      break;
    case 'move-to-group':
      selectedGroup.value = null;
      moveToGroupModal.value = true;
      break;
    case 'copy-link':
      if (firstFile) store.commit('files/setActiveShareFile', firstFile);
      break;
    case 'trash':
      moveToTrash();
      break;
    case 'upload':
      document.getElementById('fileInputBtn')?.click();
      break;
    case 'create-folder':
      createFolderModal.value = true;
      break;
    default:
      break;
  }
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
    if (editingFileId.value || editingFolderId.value) return;
    e.preventDefault();
    store.commit('files/setSelectedFiles', fileResults.value.data);
    store.commit('folders/setSelectedFolders', []);
    return;
  }

  if (e.key !== 'F2') return;
  if (editingFileId.value || editingFolderId.value) return;

  if (selectedFiles.value.length === 1) {
    startEditingFile(selectedFiles.value[0]);
    return;
  }

  if (selectedFolders.value.length === 1) {
    startEditingFolder(selectedFolders.value[0]);
  }
}
onMounted(() => {
  getFolders();
  getFiles();
  getAppScrollContainer()?.addEventListener('scroll', handleFilesScroll, { passive: true });

  // restore groups
  const saved = localStorage.getItem('folderGroups');

  if (saved) {
    folderGroups.value = JSON.parse(saved);
  }

  window.addEventListener('folder-groups-updated', () => {
    const fresh = localStorage.getItem('folderGroups');
    if (fresh) {
      folderGroups.value = JSON.parse(fresh);
    }
  });

  window.addEventListener('keydown', handleKeydown);
  window.addEventListener('click', closeContextMenu);
  window.addEventListener('scroll', closeContextMenu, true);
});

onUnmounted(() => {
  getAppScrollContainer()?.removeEventListener('scroll', handleFilesScroll);

  if (scrollRafId !== null) {
    window.cancelAnimationFrame(scrollRafId);
    scrollRafId = null;
  }

  window.removeEventListener('keydown', handleKeydown);
  window.removeEventListener('click', closeContextMenu);
  window.removeEventListener('scroll', closeContextMenu, true);

  resizeObservers.forEach((observer) => {
    observer.disconnect();
  });
  resizeObservers.clear();
});

watch([selectedFiles, previewFile], async ([files, preview]) => {
  imageDimensions.value = null;
  duration.value = 0;

  const file = preview || (files as FileI[])[0];
  if (!file) return;

  if (file.contentType?.startsWith('image/')) {
    const base64 = await store.dispatch('files/getCacheFile', { id: file.id });
    if (!base64) return;

    const img = new Image();
    img.src = base64;
    img.onload = () => {
      imageDimensions.value = { width: img.naturalWidth, height: img.naturalHeight };
    };
  }

  if (file.contentType?.startsWith('audio/') || file.contentType?.startsWith('video/')) {
    const base64 = await store.dispatch('files/getCacheFile', { id: file.id });
    if (!base64) return;

    const media = document.createElement('video');
    media.src = base64;
    media.addEventListener('loadedmetadata', () => {
      duration.value = media.duration;
      if (file.contentType?.startsWith('video/') && media.videoWidth && media.videoHeight) {
        imageDimensions.value = { width: media.videoWidth, height: media.videoHeight };
      }
    });
  }
}, { immediate: true });

watch(
  () => fileResults.value.data,
  (value) => {
    if (!value.length) return;
    store.commit('files/setPreviewFilesList', value);
  },
  { deep: true },
);

watch(folderGroups, (value) => {
  localStorage.setItem('folderGroups', JSON.stringify(value));
}, { deep: true });

watch(groupSizes, (value) => {
  localStorage.setItem(
    'folderGroupSizes',
    JSON.stringify(value),
  );
}, { deep: true });

watch(groupDivs, (els) => {
  resizeObservers.forEach((observer) => {
    observer.disconnect();
  });
  resizeObservers.clear();

  if (els && els.length) {
    els.forEach((el, index) => {
      const group = folderGroups.value[index];
      if (!group) return;

      const groupId = group.id;
      const isDesktop = window.matchMedia('(min-width: 640px)').matches;
      const savedWidth = groupSizes.value[groupId]?.width;

      if (isDesktop && savedWidth) {
        // eslint-disable-next-line no-param-reassign
        el.style.width = `${savedWidth}px`;
      } else {
        // eslint-disable-next-line no-param-reassign
        el.style.width = '';
      }

      const observer = new ResizeObserver(() => {
        window.requestAnimationFrame(() => {
          if (!el.isConnected) return;

          const currentHeight = el.offsetHeight;
          const currentWidth = el.offsetWidth;

          // Actualizar altura siempre (móvil y escritorio)
          const oldData = groupSizes.value[groupId];
          if (!oldData || Math.abs((oldData.height || 0) - currentHeight) > 2) {
            groupSizes.value[groupId] = {
              ...(oldData || { spans: 1, width: currentWidth }),
              height: currentHeight,
            };
          }

          // La lógica de columnas y redimensionado solo aplica a escritorio
          if (!isDesktop) return;

          const parent = el.parentElement?.parentElement;
          if (!parent) return;

          const gridStyle = window.getComputedStyle(parent);
          const gridColumns = gridStyle.getPropertyValue('grid-template-columns').split(' ');
          if (!gridColumns[0]) return;

          const colWidth = parseFloat(gridColumns[0]);
          const gap = parseFloat(gridStyle.getPropertyValue('gap')) || 16;
          const step = colWidth + gap;
          const spans = Math.max(1, Math.round((currentWidth + gap) / step));

          if (oldData?.spans !== spans) {
            groupSizes.value[groupId] = {
              ...groupSizes.value[groupId],
              width: (spans * step) - gap,
              spans,
            };
          }

          // Al arrastrar, dejamos que el usuario mueva el ratón libremente (fluidez).
          // Solo registramos el ajuste automático para cuando el usuario suelte el clic.
          if (!el.getAttribute('data-has-mouseup')) {
            el.setAttribute('data-has-mouseup', 'true');
            const onMouseUp = () => {
              if (el.isConnected) {
                // eslint-disable-next-line no-param-reassign
                el.style.width = '';
                el.removeAttribute('data-has-mouseup');
              }
              window.removeEventListener('mouseup', onMouseUp);
            };
            window.addEventListener('mouseup', onMouseUp);
          }
        });
      });
      observer.observe(el);
      resizeObservers.set(el, observer);
    });
  }
}, { immediate: true, deep: true });

</script>

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition:
    max-height 0.35s ease,
    opacity 0.25s ease;
  overflow: hidden;
}

.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 1;
}

.accordion-enter-to,
.accordion-leave-from {
  max-height: 1000px; /* suficiente para tu contenido */
  opacity: 1;
}
.slide-enter-active,
.slide-leave-active {
  transition: all 0.35s ease;
  overflow: hidden;
}

.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
  transform: translateY(-4px);
}

.slide-enter-to,
.slide-leave-from {
  max-height: 500px; /* ajusta según tu contenido */
  opacity: 1;
  transform: translateY(0);
}

.icon {
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 0.6s ease-out;
  will-change: transform;
}
/* SUBIDA */
.group:hover svg .icon:nth-child(1) {
  transform: translate(-10px, -70px) rotate(20deg) scale(1.2);
  transition-duration: 1.6s;
  transition-delay: 0.4s;
  animation: float1 2s ease-in-out infinite alternate;
  animation-delay: 1.9s;
}

.group:hover svg .icon:nth-child(2) {
  transform: translate(-25px, -80px) rotate(25deg) scale(1.2);
  transition-duration: 2.7s;
  transition-delay: 0.4s;
  animation: float2 2.5s ease-in-out infinite alternate;
  animation-delay: 3s;
}

.group:hover svg .icon:nth-child(3) {
  transform: translate(12px, -20px) rotate(-25deg) scale(1.2);
  transition-duration: 1.7s;
  transition-delay: 0.4s;
  animation: float3 1.8s ease-in-out infinite alternate;
  animation-delay: 1.9s;
}

.group:hover svg .icon:nth-child(4) {
  transform: translate(0px, -25px) rotate(18deg) scale(1.2);
  transition-duration: 2.3s;
  transition-delay: 0.4s;
  animation: float4 2s ease-in-out infinite alternate;
  animation-delay: 2.45s;
}

.group:hover svg .icon:nth-child(5) {
  transform: translate(3px, -55px) rotate(-20deg) scale(1.2);
  transition-duration: 1.9s;
  transition-delay: 0.4s;
  animation: float5 2.7s ease-in-out infinite alternate;
  animation-delay: 2.4s;
}

.group:not(:hover) svg .icon {
  animation: none;
  transition: transform 1.5s ease-in;
}

.lights {
  transform-origin: center;
  transform: scaleX(0.1);
  opacity: 0;
  filter: blur(1px);
  transition:
    transform 0.6s cubic-bezier(0.65, 0, 0.35, 1),
    opacity 0.4s ease,
    filter 0.2s ease;
}

/* hover */
.group:hover svg .lights {
  opacity: 1;
  transform: scaleX(1);
  transform: scaleY(1.1);
}

.spacesship {
  transform-box: fill-box;
  transform-origin: center;
  animation: spaceshipFloat 6s ease-in-out infinite;
}

/* FLOTACIÓN  */
@keyframes float {
  0% {transform: translateX(0px) scaleY(1.1);}
  25% {transform: translateX(-5px) scaleY(1.1);}
  50% {transform: translateX(4px) scaleY(1.1);}
  75% {transform: translateX(2px) scaleY(1.1);}
  100% {transform: translateX(0px) scaleY(1.1);}
}
@keyframes float1 {
  0%   { transform: translate(-10px, -70px) rotate(20deg) scale(1.2); }
  100% { transform: translate(-7px, -76px) rotate(23deg) scale(1.2); }
}

@keyframes float2 {
  0%   { transform: translate(-25px, -80px) rotate(25deg) scale(1.2); }
  100% { transform: translate(-20px, -85px) rotate(10deg) scale(1.2); }
}

@keyframes float3 {
  0%   { transform: translate(12px, -20px) rotate(-25deg) scale(1.2); }
  100% { transform: translate(18px, -26px) rotate(-20deg) scale(1.2); }
}

@keyframes float4 {
  0%   { transform: translate(0px, -25px) rotate(18deg) scale(1.2); }
  100% { transform: translate(2px, -18px) rotate(14deg) scale(1.2); }
}

@keyframes float5 {
  0%   { transform: translate(3px, -55px) rotate(-20deg) scale(1.2); }
  100% { transform: translate(9px, -64px) rotate(-28deg) scale(1.2); }
}

@keyframes spaceshipFloat {
  0%   { transform: translate(0px, 0px) rotate(0deg); }
  25%  { transform: translate(16px, 16px) rotate(-8deg); }
  50%  { transform: translate(-6px, 18px) rotate(10deg); }
  75%  { transform: translate(-8px, -8px) rotate(8deg); }
  100% { transform: translate(0px, 0px) rotate(0deg); }
}

</style>
