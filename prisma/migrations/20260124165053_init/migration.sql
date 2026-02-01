-- CreateTable
CREATE TABLE `tab_empresa` (
    `id_empresa` INTEGER NOT NULL AUTO_INCREMENT,
    `hash_empresa` VARCHAR(191) NOT NULL,
    `nome_empresa` VARCHAR(191) NOT NULL,
    `cnpj_empresa` VARCHAR(191) NOT NULL,
    `status_ativo` BOOLEAN NOT NULL,
    `dt_hr_cadastro` DATETIME(3) NOT NULL,
    `dt_hr_alteracao` DATETIME(3) NULL,
    `dt_hr_exclusao` DATETIME(3) NULL,

    UNIQUE INDEX `tab_empresa_hash_empresa_key`(`hash_empresa`),
    PRIMARY KEY (`id_empresa`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tab_usuario` (
    `id_usuario` INTEGER NOT NULL AUTO_INCREMENT,
    `hash_empresa` VARCHAR(191) NOT NULL,
    `nome_usuario` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `senha` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `dt_hr_cadastro` DATETIME(3) NOT NULL,
    `dt_hr_alteracao` DATETIME(3) NULL,
    `dt_hr_exclusao` DATETIME(3) NULL,

    INDEX `tab_usuario_hash_empresa_idx`(`hash_empresa`),
    PRIMARY KEY (`id_usuario`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tab_produto` (
    `id_produto` INTEGER NOT NULL AUTO_INCREMENT,
    `hash_empresa` VARCHAR(191) NOT NULL,
    `nome_produto` VARCHAR(191) NOT NULL,
    `vr_custo` DECIMAL(65, 30) NOT NULL,
    `vr_venda` DECIMAL(65, 30) NOT NULL,
    `status_ativo` BOOLEAN NOT NULL,
    `dt_hr_cadastro` DATETIME(3) NOT NULL,
    `dt_hr_alteracao` DATETIME(3) NULL,
    `dt_hr_exclusao` DATETIME(3) NULL,

    INDEX `tab_produto_hash_empresa_idx`(`hash_empresa`),
    PRIMARY KEY (`id_produto`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tab_venda` (
    `id_venda` INTEGER NOT NULL AUTO_INCREMENT,
    `hash_empresa` VARCHAR(191) NOT NULL,
    `id_usuario` INTEGER NOT NULL,
    `vr_total` DECIMAL(65, 30) NOT NULL,
    `status_venda` VARCHAR(191) NOT NULL,
    `forma_pagamento` VARCHAR(191) NOT NULL,
    `dt_hr_cadastro` DATETIME(3) NOT NULL,
    `dt_hr_alteracao` DATETIME(3) NULL,
    `dt_hr_exclusao` DATETIME(3) NULL,

    INDEX `tab_venda_hash_empresa_idx`(`hash_empresa`),
    INDEX `tab_venda_id_usuario_idx`(`id_usuario`),
    PRIMARY KEY (`id_venda`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tab_venda_item` (
    `id_venda_item` INTEGER NOT NULL AUTO_INCREMENT,
    `id_venda` INTEGER NOT NULL,
    `id_produto` INTEGER NOT NULL,
    `hash_empresa` VARCHAR(191) NOT NULL,
    `quantidade` INTEGER NOT NULL,
    `vr_unitario` DECIMAL(65, 30) NOT NULL,
    `vr_total_item` DECIMAL(65, 30) NOT NULL,
    `dt_hr_cadastro` DATETIME(3) NOT NULL,
    `dt_hr_alteracao` DATETIME(3) NULL,
    `dt_hr_exclusao` DATETIME(3) NULL,

    INDEX `tab_venda_item_id_venda_idx`(`id_venda`),
    INDEX `tab_venda_item_id_produto_idx`(`id_produto`),
    INDEX `tab_venda_item_hash_empresa_idx`(`hash_empresa`),
    PRIMARY KEY (`id_venda_item`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `tab_usuario` ADD CONSTRAINT `tab_usuario_hash_empresa_fkey` FOREIGN KEY (`hash_empresa`) REFERENCES `tab_empresa`(`hash_empresa`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tab_produto` ADD CONSTRAINT `tab_produto_hash_empresa_fkey` FOREIGN KEY (`hash_empresa`) REFERENCES `tab_empresa`(`hash_empresa`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tab_venda` ADD CONSTRAINT `tab_venda_hash_empresa_fkey` FOREIGN KEY (`hash_empresa`) REFERENCES `tab_empresa`(`hash_empresa`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tab_venda` ADD CONSTRAINT `tab_venda_id_usuario_fkey` FOREIGN KEY (`id_usuario`) REFERENCES `tab_usuario`(`id_usuario`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tab_venda_item` ADD CONSTRAINT `tab_venda_item_id_venda_fkey` FOREIGN KEY (`id_venda`) REFERENCES `tab_venda`(`id_venda`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tab_venda_item` ADD CONSTRAINT `tab_venda_item_id_produto_fkey` FOREIGN KEY (`id_produto`) REFERENCES `tab_produto`(`id_produto`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tab_venda_item` ADD CONSTRAINT `tab_venda_item_hash_empresa_fkey` FOREIGN KEY (`hash_empresa`) REFERENCES `tab_empresa`(`hash_empresa`) ON DELETE RESTRICT ON UPDATE CASCADE;
